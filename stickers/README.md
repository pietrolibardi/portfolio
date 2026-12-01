# Adesivos do rosto (16)

Pacote de adesivos para colar no rosto do modelo 3D, no mesmo estilo do original: objetos com cara, atitude e uma frase curta.

## A lista

| # | Adesivo | Texto | O que representa |
| --- | --- | --- | --- |
| 1 | Chaves `{ }` com cara de convencido segurando um "#" como espada | C# MODE | C# / .NET, sua base em quase todos os empregos |
| 2 | Mascote em forma de escudo vermelho digitando | NG SERVE | Angular (o comando que sobe o projeto) |
| 3 | Nuvem de óculos escuros relaxando | IN THE CLOUD | AWS e Azure |
| 4 | Raio com asinhas correndo com uma moeda | INSTANT PAY | InstaPay / FedNow / time do PIX |
| 5 | Torre-farol cujo holofote é uma câmera | SAFETY FIRST | Safety Tower (ArcelorMittal) |
| 6 | Capelo de formatura equilibrando uma placa de circuito | UFMG ENG | Engenharia Elétrica na UFMG |
| 7 | Casinha segurando uma chave dourada | HOME SWEET HOME | Pode Morar (Direcional) |
| 8 | Lupa pegando um bug em pânico | BUG HUNTER | MeloQA (gestão de testes) |
| 9 | Parafuso com cara de cadeado recusando uma chave de fenda | NO SCREWDRIVER | Parafuso Inteligente |
| 10 | Rocha de granito fazendo muque | ROCK SOLID | Portal OZA Rochas |
| 11 | Estrela orgulhosa com um card de 5 estrelas | 5 STARS | TopicRate |
| 12 | Roteador Wi-Fi com um cérebro de robô | SMART WI-FI | Pesquisa no WiNet |
| 13 | Microchip com perninhas levantando haltere | BARE METAL | Driver STM32 / embarcados |
| 14 | Xícara de café cansada mas feliz | COFFEE DRIVEN | Você |
| 15 | Coqueiro de óculos escuros na praia | VIX VIBES | Vitória/ES |
| 16 | Foguete decolando de um notebook aberto | SHIP IT | Levar produto para produção |

Os textos estão em inglês de propósito: a IA de imagem erra menos letras em inglês e sem acento. Os adesivos usam só objetos desenhados, sem logos oficiais (C#, Angular, AWS, ArcelorMittal), que os geradores costumam recusar ou distorcer.

## Como gerar

Em qualquer gerador de imagens (ChatGPT, Gemini etc.):

1. Cole o conteúdo de [`prompt-pietro.txt`](prompt-pietro.txt) e peça a imagem quadrada no maior tamanho possível.
2. Salve como `stickers/sheet.png`.
3. Corte com o script do repositório (precisa do Pillow: `python3 -m pip install Pillow`):

```bash
python3 stickers/slice_sheet.py stickers/sheet.png --grid 4 --names stickers/names-pietro.txt --format png --size 1024 --out stickers/out --contact stickers/out/contact.png
```

Confira o `contact.png`: se alguma frase vier com letra errada, gere de novo só aquele adesivo (um adesivo por imagem, mesmo estilo e fundo magenta).

## Depois

Converta para WebP e copie para `web/public/stickers/<nome>.webp`; a cena (`web/src/scene/StickerScene.tsx`) carrega os adesivos por nome.
