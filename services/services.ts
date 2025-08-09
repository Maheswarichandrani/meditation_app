import { Audio } from 'expo-av';
import { AVPlaybackStatus } from 'expo-av';


export interface AudioState {
    isPlaying: boolean;
    isLoading: boolean;
    currentTime: number;
    duration: number;
    error: string | null;
}

class AudioService {
    private sound: Audio.Sound | null = null;
    private listeners: ((state: AudioState) => void)[] = [];
    private currentState: AudioState = {
        isPlaying: false,
        isLoading: false,
        currentTime: 0,
        duration: 0,
        error: null,
    };

    constructor() {
        this.setupAudio();
    }

    private async setupAudio() {
        try {
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: false,
                staysActiveInBackground: true,
                //interruptionModeIOS: Audio.InterruptionModeIOS.DO_NOT_MIX,
                playsInSilentModeIOS: true,
                shouldDuckAndroid: true,
               // interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
                playThroughEarpieceAndroid: false,
            });
        } catch (error) {
            console.error('Failed to setup audio:', error);
        }
    }

    private updateState(updates: Partial<AudioState>) {
        this.currentState = { ...this.currentState, ...updates };
        this.listeners.forEach(listener => listener(this.currentState));
    }

    public subscribe(listener: (state: AudioState) => void) {
        this.listeners.push(listener);
        // Immediately call with current state
        listener(this.currentState);

        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    public async loadAudio(uri: string): Promise<void> {
        try {
            this.updateState({ isLoading: true, error: null });

            // Unload previous sound
            if (this.sound) {
                await this.sound.unloadAsync();
                this.sound = null;
            }

            const { sound } = await Audio.Sound.createAsync(
                { uri },
                {
                    shouldPlay: false,
                    isLooping: false,
                    volume: 0.7,
                },
                this.onPlaybackStatusUpdate
            );

            this.sound = sound;
            this.updateState({ isLoading: false });
        } catch (error) {
            console.error('Failed to load audio:', error);
            this.updateState({
                isLoading: false,
                error: 'Failed to load audio file'
            });
        }
    }

    private onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
        if (status.isLoaded) {
            this.updateState({
                isPlaying: status.isPlaying,
                currentTime: status.positionMillis ? status.positionMillis / 1000 : 0,
                duration: status.durationMillis ? status.durationMillis / 1000 : 0,
            });

            // Handle playback completion
            if (status.didJustFinish) {
                this.updateState({ isPlaying: false, currentTime: 0 });
            }
        } else if (status.error) {
            this.updateState({
                error: `Playback error: ${status.error}`,
                isPlaying: false,
                isLoading: false
            });
        }
    };

    public async play(): Promise<void> {
        try {
            if (this.sound) {
                await this.sound.playAsync();
            }
        } catch (error) {
            console.error('Failed to play audio:', error);
            this.updateState({ error: 'Failed to play audio' });
        }
    }

    public async pause(): Promise<void> {
        try {
            if (this.sound) {
                await this.sound.pauseAsync();
            }
        } catch (error) {
            console.error('Failed to pause audio:', error);
            this.updateState({ error: 'Failed to pause audio' });
        }
    }

    public async stop(): Promise<void> {
        try {
            if (this.sound) {
                await this.sound.stopAsync();
                await this.sound.setPositionAsync(0);
            }
        } catch (error) {
            console.error('Failed to stop audio:', error);
        }
    }

    public async seekTo(positionSeconds: number): Promise<void> {
        try {
            if (this.sound) {
                await this.sound.setPositionAsync(positionSeconds * 1000);
            }
        } catch (error) {
            console.error('Failed to seek audio:', error);
            this.updateState({ error: 'Failed to seek audio' });
        }
    }

    public async setVolume(volume: number): Promise<void> {
        try {
            if (this.sound) {
                await this.sound.setVolumeAsync(Math.max(0, Math.min(1, volume)));
            }
        } catch (error) {
            console.error('Failed to set volume:', error);
        }
    }

    public async skipForward(seconds: number = 15): Promise<void> {
        if (this.sound) {
            const newPosition = Math.min(
                this.currentState.currentTime + seconds,
                this.currentState.duration
            );
            await this.seekTo(newPosition);
        }
    }

    public async skipBackward(seconds: number = 15): Promise<void> {
        if (this.sound) {
            const newPosition = Math.max(this.currentState.currentTime - seconds, 0);
            await this.seekTo(newPosition);
        }
    }

    public async unload(): Promise<void> {
        try {
            if (this.sound) {
                await this.sound.unloadAsync();
                this.sound = null;
            }
            this.updateState({
                isPlaying: false,
                isLoading: false,
                currentTime: 0,
                duration: 0,
                error: null,
            });
        } catch (error) {
            console.error('Failed to unload audio:', error);
        }
    }

    public getCurrentState(): AudioState {
        return this.currentState;
    }
}

export default new AudioService();