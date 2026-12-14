function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 82.21.200.221:1080",
        "SOCKS 87.249.245.96:1080",
        "SOCKS 45.74.31.50:17123",
        "SOCKS 217.60.178.27:1080",
        "SOCKS 103.148.150.35:10808",
        "SOCKS 168.119.173.104:41346",
        "SOCKS 195.58.38.35:1080",
        "SOCKS 178.20.45.58:1080",
        "SOCKS 118.179.136.122:9090",
        "SOCKS 47.79.86.137:1080",
        "SOCKS 82.160.138.224:1080",
        "SOCKS 94.232.62.170:1080",
        "SOCKS 34.131.154.161:40001",
        "SOCKS 223.25.109.74:8199",
        "SOCKS 80.72.116.106:1080",
        "SOCKS 43.252.237.169:1080",
        "SOCKS 137.59.195.198:1080",
        "SOCKS 8.130.71.75:1080",
        "SOCKS 95.168.164.27:1080",
        "SOCKS 89.189.72.235:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}