FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
    asterisk \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY extensions.conf /etc/asterisk/extensions.conf
COPY pjsip.conf /etc/asterisk/pjsip.conf
COPY rtp.conf /etc/asterisk/rtp.conf

RUN chown -R asterisk:asterisk /etc/asterisk

CMD ["asterisk", "-f", "-vvv"]