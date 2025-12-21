# Deploy

How to deploy the pomodoro app to the server.

## LOCAL: Build image, save and deploy to server

```bash
export DOCKER_DEFAULT_PLATFORM=linux/amd64
docker build -t pomodoro .
docker image inspect pomodoro >/dev/null
docker save -o "/tmp/pomodoro-docker-image.tar" pomodoro
scp /tmp/pomodoro-docker-image.tar ssc@cx31:~/
```

## SERVER: Load image and restart service

```bash
ssh cx31
cd /var/www/pomodoro.simonschafheutle.de/app/
./stop.sh
./update.sh
./start.sh
```
