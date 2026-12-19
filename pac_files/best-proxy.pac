function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS 154.26.128.121:1080",
        "SOCKS 131.153.163.126:31384",
        "SOCKS 65.20.79.228:40001",
        "SOCKS 116.101.7.126:1066",
        "SOCKS 5.189.38.147:7777",
        "SOCKS 31.163.202.186:9050",
        "SOCKS 222.71.205.37:1084",
        "SOCKS 144.168.125.135:20194",
        "SOCKS 101.2.166.41:1080",
        "SOCKS 159.65.45.169:1080",
        "SOCKS 141.11.109.125:9051",
        "SOCKS 197.211.242.45:1080",
        "SOCKS 154.221.24.92:1080",
        "SOCKS 188.244.117.60:9050",
        "SOCKS 45.74.31.25:14730",
        "SOCKS 45.74.31.47:16276",
        "SOCKS 36.255.227.196:1080",
        "SOCKS 103.250.173.108:1080",
        "SOCKS 37.27.249.230:1080",
        "SOCKS 176.195.81.251:1080",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}