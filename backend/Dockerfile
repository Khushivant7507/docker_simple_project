# FROM python:3.11-trixie

# ADD backend/requirements.txt /app/requirements.txt

# RUN pip install -r /app/requirements.txt

# ADD backend /app

# WORKDIR /app

# ENTRYPOINT [ "python" ]

# CMD [ "app.py" ]

FROM python:3.11-trixie

WORKDIR /app

COPY requirements.txt .

RUN pip install -r requirements.txt

COPY . .

CMD ["python", "app.py"]