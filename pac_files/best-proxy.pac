function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 183.98.112.223:1080",
        "SOCKS 58.187.104.62:1081",
        "SOCKS 58.89.82.209:1080",
        "SOCKS 144.168.125.131:20048",
        "SOCKS 187.251.233.237:1080",
        "SOCKS 85.174.84.22:1080",
        "SOCKS 47.247.130.90:1080",
        "SOCKS 183.236.77.221:8888",
        "SOCKS 104.222.242.132:20204",
        "SOCKS 45.135.148.99:1080",
        "SOCKS 8.211.42.167:8081",
        "SOCKS 64.181.247.193:443",
        "SOCKS 69.174.54.5:19599",
        "SOCKS 103.215.216.13:9050",
        "SOCKS 69.174.54.218:12355",
        "SOCKS 103.146.17.148:1080",
        "SOCKS 47.252.18.37:9098",
        "SOCKS 143.105.153.7:1080",
        "SOCKS 43.251.225.160:1080",
        "SOCKS 62.60.231.45:10808",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}