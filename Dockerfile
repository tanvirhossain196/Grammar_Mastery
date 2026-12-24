FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt && mkdir /data
COPY server.py logo.svg index.html normal.pdf grammar.pdf ./
COPY js ./js
COPY css ./css
COPY source ./source
ENV HOST=0.0.0.0 PORT=8080 NINJA_DB=/data/ninja.sqlite
VOLUME /data
EXPOSE 8080
CMD ["python","server.py"]
