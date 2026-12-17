function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 69.174.54.62:10000",
        "SOCKS 94.181.174.18:10808",
        "SOCKS 180.105.87.52:8989",
        "SOCKS 192.71.168.180:1080",
        "SOCKS 23.149.60.70:5555",
        "SOCKS 45.159.239.128:1080",
        "SOCKS 45.207.219.34:1080",
        "SOCKS 103.119.1.160:5555",
        "SOCKS 80.72.116.106:1080",
        "SOCKS 14.179.25.130:20000",
        "SOCKS 116.101.0.43:1111",
        "SOCKS 176.122.74.108:1080",
        "SOCKS 14.195.220.126:1080",
        "SOCKS 154.12.58.81:1080",
        "SOCKS 34.172.250.228:1080",
        "SOCKS 165.22.107.222:1080",
        "SOCKS 203.91.76.32:1080",
        "SOCKS 104.238.220.231:1080",
        "SOCKS 157.254.223.42:1081",
        "SOCKS 176.65.151.240:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}