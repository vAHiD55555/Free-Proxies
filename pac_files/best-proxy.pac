function FindProxyForURL(url, host) {
    var proxyList = [
        "SOCKS <p>Varnish cache server</p>",
        "SOCKS </head>",
        "SOCKS <?xml version="1.0" encoding="utf-8"?>",
        "SOCKS <title>503 Backend.max_conn reached</title>",
        "SOCKS <body>",
        "SOCKS <head>",
        "SOCKS <p>Details: cache-hhr-khhr2060048-HHR 1798326728 2204476884</p>",
        "SOCKS <h3>Error 54113</h3>",
        "SOCKS <h3>Error 54113</h3>",
        "SOCKS <html>",
        "SOCKS <p>Details: cache-bur-kbur8200145-BUR 1798326729 2392950079</p>",
        "SOCKS "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">",
        "SOCKS <h1>Error 503 Backend.max_conn reached</h1>",
        "SOCKS <p>Varnish cache server</p>",
        "SOCKS <head>",
        "SOCKS <hr>",
        "SOCKS <p>Backend.max_conn reached</p>",
        "SOCKS <hr>",
        "SOCKS <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"",
        "SOCKS <?xml version="1.0" encoding="utf-8"?>",
    ];
    var i = Math.floor(Math.random() * proxyList.length);
    return proxyList[i];
}