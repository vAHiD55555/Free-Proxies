function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 109.176.229.220:1080",
        "SOCKS 188.19.202.254:1080",
        "SOCKS 185.196.61.251:1080",
        "SOCKS 167.99.3.26:6240",
        "SOCKS 2.179.71.54:1080",
        "SOCKS 83.222.24.37:1080",
        "SOCKS 154.201.94.205:1080",
        "SOCKS 116.147.56.246:7890",
        "SOCKS 138.124.85.83:1080",
        "SOCKS 78.129.135.118:1080",
        "SOCKS 23.95.130.184:1081",
        "SOCKS 45.199.116.209:1080",
        "SOCKS 81.28.6.1:1080",
        "SOCKS 31.43.194.184:1080",
        "SOCKS 27.74.13.255:5000",
        "SOCKS 124.65.117.38:7302",
        "SOCKS 78.142.217.197:1080",
        "SOCKS 8.209.96.245:8090",
        "SOCKS 104.239.83.248:9054",
        "SOCKS 180.158.222.93:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}