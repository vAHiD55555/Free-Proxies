function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 69.174.54.95:10000",
        "SOCKS 8.211.51.115:88",
        "SOCKS 116.96.36.148:1076",
        "SOCKS 147.45.224.100:1080",
        "SOCKS 180.93.202.202:1080",
        "SOCKS 185.173.179.184:34567",
        "SOCKS 190.218.74.74:1080",
        "SOCKS 42.115.12.86:20001",
        "SOCKS 180.125.38.69:8989",
        "SOCKS 89.189.72.235:1080",
        "SOCKS 221.176.85.229:1080",
        "SOCKS 185.27.135.75:1080",
        "SOCKS 154.222.19.64:10808",
        "SOCKS 129.203.131.251:8090",
        "SOCKS 65.20.105.241:10001",
        "SOCKS 68.183.22.37:10000",
        "SOCKS 185.20.47.94:1080",
        "SOCKS 188.242.163.28:21",
        "SOCKS 167.99.78.222:1080",
        "SOCKS 77.37.209.86:1081",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}