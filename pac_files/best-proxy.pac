function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 103.155.185.26:1088",
        "SOCKS 175.100.74.26:1080",
        "SOCKS 8.221.138.111:8192",
        "SOCKS 77.221.152.210:36219",
        "SOCKS 117.201.242.124:1080",
        "SOCKS 183.80.198.19:1080",
        "SOCKS 157.66.26.151:1080",
        "SOCKS 103.82.23.118:6210",
        "SOCKS 91.228.31.42:2080",
        "SOCKS 103.88.234.239:40004",
        "SOCKS 188.17.158.117:1080",
        "SOCKS 123.253.63.158:1259",
        "SOCKS 93.157.254.117:10808",
        "SOCKS 194.87.96.31:1080",
        "SOCKS 192.210.196.4:1080",
        "SOCKS 142.93.21.46:61616",
        "SOCKS 47.82.107.150:1011",
        "SOCKS 218.95.39.114:59999",
        "SOCKS 35.172.178.212:1080",
        "SOCKS 118.71.88.86:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}