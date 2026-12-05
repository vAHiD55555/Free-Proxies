function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 188.0.153.235:1080",
        "SOCKS 87.228.102.241:40001",
        "SOCKS 142.93.21.46:61616",
        "SOCKS 27.69.71.250:1085",
        "SOCKS 178.158.198.212:1080",
        "SOCKS 111.67.103.162:1080",
        "SOCKS 2.60.6.137:1080",
        "SOCKS 45.155.69.220:1080",
        "SOCKS 185.58.159.177:1080",
        "SOCKS 43.98.116.11:1080",
        "SOCKS 45.151.101.55:1084",
        "SOCKS 65.20.79.228:40002",
        "SOCKS 58.187.44.103:1087",
        "SOCKS 138.124.66.203:1080",
        "SOCKS 144.172.94.53:1080",
        "SOCKS 193.178.226.93:1080",
        "SOCKS 154.36.153.179:10809",
        "SOCKS 91.226.172.214:1080",
        "SOCKS 42.112.52.250:20001",
        "SOCKS 193.43.104.206:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}