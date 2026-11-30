function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 195.19.49.21:1080",
        "SOCKS 23.95.222.32:9080",
        "SOCKS 42.115.12.80:20001",
        "SOCKS 203.91.76.32:1080",
        "SOCKS 93.115.18.235:8008",
        "SOCKS 203.25.208.163:1100",
        "SOCKS 46.4.85.245:444",
        "SOCKS 69.174.54.8:10000",
        "SOCKS 112.230.49.221:20002",
        "SOCKS 116.104.251.199:1097",
        "SOCKS 45.74.31.46:41238",
        "SOCKS 69.174.54.109:10402",
        "SOCKS 151.241.14.41:1080",
        "SOCKS 37.16.2.124:1080",
        "SOCKS 188.17.153.86:11080",
        "SOCKS 158.247.224.147:1080",
        "SOCKS 42.112.52.16:20001",
        "SOCKS 172.86.112.25:1080",
        "SOCKS 47.242.155.74:12522",
        "SOCKS 27.73.208.144:1085",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}