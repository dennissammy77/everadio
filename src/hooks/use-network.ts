import NetInfo from '@react-native-community/netinfo';

export class NetworkManager {
    static async checkNetworkStatus() {
        const netInfo = await NetInfo.fetch();
        console.log('netInfo: ', netInfo);
        return netInfo.isConnected;
    }
}