# The model is not in the image: it is a folder of the machine, mounted read-only at /model (see model.sh).
FROM python:3.13-slim
RUN pip install --no-cache-dir --disable-pip-version-check numpy==2.3.4 onnxruntime==1.23.2 soundfile==0.13.1 && useradd --uid 1000 --create-home vulgo
COPY voice.py /app/voice.py
USER vulgo
ENV PYTHONDONTWRITEBYTECODE=1
EXPOSE 8080
HEALTHCHECK --interval=60s --timeout=5s --start-period=60s CMD python -c "import urllib.request as u; u.urlopen('http://127.0.0.1:8080/health', timeout=4)"
CMD ["python", "/app/voice.py"]
