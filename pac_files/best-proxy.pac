function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 66.212.18.123:1080",
        "SOCKS 43.198.26.236:1080",
        "SOCKS 69.174.54.196:12630",
        "SOCKS 178.18.147.109:9050",
        "SOCKS 139.84.141.51:1081",
        "SOCKS 116.101.84.186:1032",
        "SOCKS 160.191.54.47:3128",
        "SOCKS 5.42.123.150:1080",
        "SOCKS 38.60.134.192:1080",
        "SOCKS 185.225.32.40:1080",
        "SOCKS 91.90.25.89:1080",
        "SOCKS 95.84.137.189:1080",
        "SOCKS 31.40.17.49:1080",
        "SOCKS 120.133.82.62:44189",
        "SOCKS 46.161.27.244:995",
        "SOCKS 43.131.25.228:9000",
        "SOCKS 124.230.195.106:1080",
        "SOCKS 42.115.12.228:20001",
        "SOCKS 2.60.6.137:1080",
        "SOCKS 171.245.71.144:1092",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}