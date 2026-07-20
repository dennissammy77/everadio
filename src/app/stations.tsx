import apiClient from "@/constants/apiClient";
import { useAudioPlayer } from "expo-audio";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Station {
    bitrate: number,
    changeuuid: string,
    clickcount: number,
    clicktimestamp: string,
    clicktimestamp_iso8601: string,
    clicktrend: number,
    codec: string,
    country: string,
    countrycode: string,
    favicon: string,
    geo_distance: any,
    geo_lat: any,
    geo_long: any,
    has_extended_info: boolean,
    hls: number,
    homepage: string,
    iso_3166_2: string,
    language: string,
    languagecodes: string,
    lastchangetime: string,
    lastchangetime_iso8601: string,
    lastcheckok: number,
    lastcheckoktime: string,
    lastcheckoktime_iso8601: string,
    lastchecktime: string,
    lastchecktime_iso8601: string,
    lastlocalchecktime: string,
    lastlocalchecktime_iso8601: string,
    name: string,
    serveruuid: any,
    ssl_error: number,
    state: string,
    stationuuid: string,
    tags: string,
    url: string,
    url_resolved: string,
    votes: number
}

export default function Stations() {
    const [isLoading, setIsLoading] = useState(false);
    const [stations, setStations] = useState<Station[]>([]);
    const [selectedStation, setSelectedStation] = useState<Station | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const fetchStations = useCallback(async () => {
        try {
            setIsLoading(true);
            const response = await apiClient.get('http://de1.api.radio-browser.info/json/stations/bycountrycodeexact/KE');
            setStations(response);
            console.log("response", response);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStations();
    }, []);

    return (
        <SafeAreaView>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text>Stations</Text>
                {isLoading && <ActivityIndicator size="large" color="#0000ff" />}
                <Button title="Refresh" onPress={fetchStations} />
            </View>
            <FlatList
                data={stations}
                renderItem={({ item }) => (
                    <StationCard station={item} setSelectedStation={setSelectedStation} />
                )}
                keyExtractor={(item) => item.stationuuid}
            />

            {/* Mini Player */}

            {selectedStation && (
                <MiniPlayer station={selectedStation} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
            )}
        </SafeAreaView>
    )
};

const StationCard = ({ station, setSelectedStation }: { station: Station, setSelectedStation: (station: Station) => void }) => {

    const handleSelectStation = useCallback((station: Station) => {
        setSelectedStation(station);
    }, []);
    return (
        <TouchableOpacity onPress={() => handleSelectStation(station)} style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 10, paddingHorizontal: 10, gap: 10 }}>
            <Image source={{ uri: station.favicon }} style={{ width: 50, height: 50 }} />
            <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ fontWeight: 'bold' }}>{station.name}</Text>
                <Text style={{ fontSize: 12, color: 'gray' }}>{station.tags}</Text>
            </View>
        </TouchableOpacity>
    )
}

const MiniPlayer = ({ station, isPlaying, setIsPlaying }: { station: Station, isPlaying: boolean, setIsPlaying: (isPlaying: boolean) => void }) => {
    const audio = useAudioPlayer(station?.url_resolved || '');
    useEffect(() => {
        if (isPlaying) {
            audio.play();
        } else {
            audio.pause();
        }
    }, [station?.url_resolved, isPlaying]);

    const handlePlay = async () => {
        setIsPlaying(!isPlaying);
    }
    return (
        <View style={{ position: 'absolute', height: 100, bottom: 40, left: 10, right: 10, backgroundColor: 'black', padding: 20, borderRadius: 16, flexDirection: 'row', alignItems: 'start', gap: 10 }}>
            <Image source={{ uri: station?.favicon }} style={{ width: 50, height: 50 }} />
            <View style={{ flex: 1 }}>
                <Text style={{ color: 'white' }}>{station?.name}</Text>
                <Text style={{ color: 'white', fontSize: 12 }}>{station?.tags}</Text>
                {isPlaying && <Text style={{ color: 'white', fontSize: 12 }}>Playing...</Text>}
            </View>
            <TouchableOpacity
                onPress={handlePlay}
                style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: 'red', padding: 5, borderRadius: 16, width: 50, height: 50 }}
            >
                <Text style={{ color: 'white', fontSize: 12 }}>
                    {isPlaying ? 'Pause' : 'Play'}
                </Text>
            </TouchableOpacity>
        </View>
    )
}