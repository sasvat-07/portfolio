# Static portfolio served by BusyBox httpd
FROM busybox:1.37

WORKDIR /www

# Only the files the page needs
COPY index.html style.css script.js ./

# Run without root on an unprivileged port
USER nobody
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1

CMD ["httpd", "-f", "-v", "-p", "8080", "-h", "/www"]
