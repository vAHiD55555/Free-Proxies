function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 14.32.24.79:1080",
        "SOCKS 103.189.218.76:6969",
        "SOCKS 176.9.107.170:1081",
        "SOCKS 81.211.26.237:1080",
        "SOCKS 69.174.54.224:15209",
        "SOCKS 123.145.143.88:10808",
        "SOCKS 212.103.116.73:1080",
        "SOCKS 69.174.54.39:11946",
        "SOCKS 104.222.242.132:20200",
        "SOCKS 109.172.55.227:1082",
        "SOCKS 154.62.226.187:9051",
        "SOCKS 45.74.31.42:14015",
        "SOCKS 69.174.54.19:19169",
        "SOCKS 45.135.148.39:1080",
        "SOCKS 31.56.117.71:443",
        "SOCKS 77.73.14.147:1080",
        "SOCKS 95.140.155.125:1080",
        "SOCKS 34.217.195.85:20000",
        "SOCKS 47.238.246.116:1011",
        "SOCKS 137.175.74.212:5003",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}