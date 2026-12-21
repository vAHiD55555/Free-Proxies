function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 103.195.102.123:10813",
        "SOCKS 185.112.83.80:1080",
        "SOCKS 104.245.245.218:1080",
        "SOCKS 79.137.197.76:1080",
        "SOCKS 90.150.187.82:1080",
        "SOCKS 148.230.242.66:1080",
        "SOCKS 41.139.159.185:1080:Kenya",
        "SOCKS 124.248.177.44:1080",
        "SOCKS 87.248.130.104:1080",
        "SOCKS 109.194.174.104:1080",
        "SOCKS 117.82.71.155:7890",
        "SOCKS 27.74.14.60:5000",
        "SOCKS 45.74.31.22:16308",
        "SOCKS 123.253.63.44:1224",
        "SOCKS 216.144.231.111:1080",
        "SOCKS 64.90.0.60:12345",
        "SOCKS 149.210.44.175:1080",
        "SOCKS 146.103.125.38:9054",
        "SOCKS 103.36.35.254:5678:Indonesia",
        "SOCKS 172.99.187.33:4145:Puerto Rico",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}