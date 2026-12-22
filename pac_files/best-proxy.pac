function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 38.242.156.163:9050",
        "SOCKS 103.88.234.239:40004",
        "SOCKS 113.161.134.128:1080:Vietnam",
        "SOCKS 43.161.241.50:10808",
        "SOCKS 110.235.247.154:1080",
        "SOCKS 171.232.51.177:5000",
        "SOCKS 43.157.200.223:40001",
        "SOCKS 45.74.31.30:8082",
        "SOCKS 113.53.29.228:13629:Thailand",
        "SOCKS 171.252.131.168:1080",
        "SOCKS 34.172.250.228:1080",
        "SOCKS 31.56.189.176:10809",
        "SOCKS 110.39.13.162:1080",
        "SOCKS 5.9.144.16:1080",
        "SOCKS 102.17.45.80:1080",
        "SOCKS 42.114.45.64:1080",
        "SOCKS 176.97.210.116:9091",
        "SOCKS 124.217.0.59:1080",
        "SOCKS 45.74.31.40:10355",
        "SOCKS 34.130.43.186:40001",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}