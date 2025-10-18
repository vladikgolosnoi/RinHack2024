from flask import Flask, request
import requests

app = Flask(__name__)

TOKEN = '7654655523:AAGTS5qh7mBzlTzAitTlSYdjLfBOLkWDxLE'
URL = f'https://gamecin.yhub.net{TOKEN}/'

@app.route('/webhook', methods=['POST'])
def webhook():
    data = request.json
    chat_id = data['message']['chat']['id']
    text = data['message']['text']

    if text == '/start':
        response = 'Привет! Нажми на кнопку, чтобы открыть веб-приложение.'
        keyboard = [[{'text': 'Открыть Веб-Приложение', 'url': 'https://yourwebapp.com?startapp'}]]
        reply_markup = {'inline_keyboard': keyboard}
        requests.post(URL + 'sendMessage', data={'chat_id': chat_id, 'text': response, 'reply_markup': reply_markup})

    return 'ok'

if __name__ == '__main__':
    app.run(port=5000)
    