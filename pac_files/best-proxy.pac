function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 82.22.2.223:1080",
        "SOCKS 54.39.139.227:1080",
        "SOCKS 197.232.77.212:1080",
        "SOCKS 103.105.55.68:1080",
        "SOCKS 144.172.91.176:1081",
        "SOCKS 46.226.165.82:8443",
        "SOCKS 124.41.240.190:1080",
        "SOCKS 92.100.221.184:9050",
        "SOCKS 78.137.88.66:10800",
        "SOCKS 108.61.185.188:1080",
        "SOCKS 47.237.92.86:50",
        "SOCKS 185.248.138.217:1080",
        "SOCKS 148.230.167.203:1080",
        "SOCKS 160.191.54.47:3128",
        "SOCKS 109.254.26.27:2080",
        "SOCKS 2.60.6.137:1080",
        "SOCKS 154.222.19.64:10808",
        "SOCKS 172.109.168.65:1080",
        "SOCKS 37.193.218.66:1080",
        "SOCKS 193.43.104.128:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}