function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 116.104.52.124:1091",
        "SOCKS 46.72.251.3:1080",
        "SOCKS 31.58.46.112:1080",
        "SOCKS 8.130.90.177:8080",
        "SOCKS 5.175.217.64:1080",
        "SOCKS 36.251.66.20:1081",
        "SOCKS 185.147.72.168:1081",
        "SOCKS 200.165.227.163:1080",
        "SOCKS 135.181.79.187:40001",
        "SOCKS 212.220.113.31:1080",
        "SOCKS 116.101.13.116:20001",
        "SOCKS 86.110.194.159:1080",
        "SOCKS 116.101.13.111:20001",
        "SOCKS 149.248.194.233:9000",
        "SOCKS 103.100.158.115:10809",
        "SOCKS 35.234.22.129:1080",
        "SOCKS 171.253.91.148:1100",
        "SOCKS 157.85.98.41:10802",
        "SOCKS 159.89.51.75:10000",
        "SOCKS 37.237.228.113:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}