import { SafeAreaView } from "react-native-safe-area-context";


const PRODUCTS = [
    { category: '水果', price: '￥1', name: 'PingGuo' },
    { category: '水果', price: '￥1', name: 'HuoLongGuo' },
    { category: '水果', price: '￥2', name: 'BaiXiangGuo' },
    { category: '蔬菜', price: '￥2', name: 'BoCai' },
    { category: '蔬菜', price: '￥4', name: 'NanGua' },
    { category: '蔬菜', price: '￥1', name: 'WanDou' },
];

const App = () => {
    return (
        <SafeAreaView style={{ marginHorizontal: 30 }}>
        </SafeAreaView>
    );

}

export default App;