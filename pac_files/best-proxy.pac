function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 144.168.125.135:20063",
        "SOCKS 85.17.61.12:40000",
        "SOCKS 14.36.232.55:1080",
        "SOCKS 46.29.147.132:1080",
        "SOCKS 31.59.234.26:40001",
        "SOCKS 185.239.141.194:10808",
        "SOCKS 102.17.2.198:1080",
        "SOCKS 92.38.128.146:50080",
        "SOCKS 69.174.54.194:17632",
        "SOCKS 154.127.83.187:1080:Niger",
        "SOCKS 69.87.202.10:20193",
        "SOCKS 169.58.210.206:1080",
        "SOCKS 184.183.151.89:1080",
        "SOCKS 65.21.252.66:10811",
        "SOCKS 120.0.23.171:1083",
        "SOCKS 42.112.14.245:1111",
        "SOCKS 194.15.56.97:1080",
        "SOCKS 104.222.247.148:20207",
        "SOCKS 102.0.11.6:1080",
        "SOCKS 94.228.252.221:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}