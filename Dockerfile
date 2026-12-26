FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt && mkdir /data
COPY server.py app.webmanifest icon192.png icon512.png logo.svg index.html normal.pdf words40.pdf bangla.pdf covers.png grammar.pdf ./
COPY js ./js
COPY css ./css
COPY source ./source
COPY book ./book
COPY manual ./manual
ENV HOST=0.0.0.0 PORT=8080 NINJA_DB=/data/ninja.sqlite
VOLUME /data
EXPOSE 8080
CMD ["python","server.py"]
