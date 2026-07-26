import { Station } from "@/constants/types";
import { useRadioStore } from "@/store";
import Ionicons from '@expo/vector-icons/Ionicons';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useEffect, useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { Toast } from 'toastify-react-native';

export default function MiniPlayer({ station, isPlaying, setIsPlaying }: { station: Station, isPlaying: boolean, setIsPlaying: (isPlaying: boolean) => void }) {
    const audio = useAudioPlayer(station?.url_resolved || '');
    const addSavedStation = useRadioStore(state => state.addSavedStation);
    const removeSavedStation = useRadioStore(state => state.removeSavedStation);
    const isStationSavedFromStore = useRadioStore(state => state.isStationSaved);
    const setSelectedStationFromStore = useRadioStore(state => state.setSelectedStation);
    const [isSaved, setIsSaved] = useState(isStationSavedFromStore(station));
    const status = useAudioPlayerStatus(audio);
    console.log('status: ', status.playing)
    console.log('station: ', JSON.stringify(station, null, 2), isSaved, isStationSavedFromStore(station))

    useEffect(() => {
        setIsSaved(isStationSavedFromStore(station));
        if (isPlaying) {
            audio.play();
            setAudioModeAsync({
                playsInSilentMode: true,
                shouldPlayInBackground: true,
                interruptionMode: 'doNotMix',
            });
            audio.setActiveForLockScreen(true, {
                title: station.name || 'Eve Radio',
                artist: station.tags || 'Radio',
                albumTitle: station.country || 'Radio',
                artworkUrl: station?.favicon || null,
            });
        } else {
            audio.pause();
            audio.setActiveForLockScreen(false);
        }
    }, [station?.url_resolved, isPlaying]);

    const handlePlay = async () => {
        setIsPlaying(!isPlaying);
    };

    const handleStop = async () => {
        setIsPlaying(false);
        audio.pause();
        audio.setActiveForLockScreen(false);
        setSelectedStationFromStore(null);
    };

    const handleSaveOrRemoveStation = async () => {
        if (isSaved) {
            removeSavedStation(station);
            setIsSaved(false);
            Toast.success('Station removed successfully');
        } else {
            addSavedStation(station);
            setIsSaved(true);
            Toast.success('Station saved successfully');
        }
    };

    return (
        <View style={{ height: 100, backgroundColor: 'black', padding: 20, borderRadius: 16, flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
            <Image source={{ uri: station?.favicon }} style={{ width: 50, height: 50 }} />
            <View style={{ flex: 1 }}>
                <Text style={{ color: 'white' }}>{station?.name}</Text>
                <Text style={{ color: 'white', fontSize: 12 }} numberOfLines={1}>{station?.tags || "-"}</Text>
                <Text style={{ color: 'white', fontSize: 12 }} numberOfLines={1}>{station?.country}</Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 4, alignItems: 'flex-end' }}>
                <TouchableOpacity
                    onPress={handlePlay}
                    style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 10, padding: 5, width: 36, height: 36 }}
                >
                    {isPlaying ? <Ionicons name="pause" size={24} color="white" /> : <Ionicons name="play" size={24} color="white" />}
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={handleStop}
                    style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 10, padding: 5, width: 36, height: 36 }}
                >
                    <Ionicons name="stop" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={handleSaveOrRemoveStation}
                    style={{ justifyContent: 'center', alignItems: 'center', padding: 5, width: 36, height: 36 }}>
                    <Ionicons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={28} color={isSaved ? 'yellow' : 'white'} />
                </TouchableOpacity>
            </View>
        </View>
    )
};