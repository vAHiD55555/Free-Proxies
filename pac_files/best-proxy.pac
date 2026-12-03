function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 103.86.44.77:30244",
        "SOCKS 43.161.248.18:1080",
        "SOCKS 163.5.85.65:1080",
        "SOCKS 194.186.5.21:1080",
        "SOCKS 102.0.14.42:1080",
        "SOCKS 149.88.72.174:5555",
        "SOCKS 45.135.148.41:1080",
        "SOCKS 27.102.70.198:5555",
        "SOCKS 186.246.31.197:9050",
        "SOCKS 31.192.108.55:10808",
        "SOCKS 217.25.228.102:9053",
        "SOCKS 154.205.136.198:1080",
        "SOCKS 159.65.45.169:1080",
        "SOCKS 69.174.54.180:15843",
        "SOCKS 84.22.148.155:1080",
        "SOCKS 162.205.140.178:55555",
        "SOCKS 89.189.84.62:9090",
        "SOCKS 57.129.134.10:8086",
        "SOCKS 69.174.54.249:12993",
        "SOCKS 129.150.47.213:9050",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}