const flipbooks={"geometry.pokevox.form.butterfree_gmax": "fx-0.json", "geometry.namespace_charizard": "fx-1.json", "geometry.pokevox.form.charizard_mega_x": "fx-2.json", "geometry.pokevox.form.charizard_mega_y": "fx-3.json", "geometry.pokevox.form.charizard_gmax": "fx-4.json", "geometry.namespace_charmander": "fx-5.json", "geometry.namespace_charmeleon": "fx-6.json", "geometry.pokevox.form.eevee_gmax": "fx-7.json", "geometry.namespace_gastly": "fx-8.json", "geometry.pokevox.form.gengar_gmax": "fx-9.json", "geometry.namespace_grimer": "fx-10.json", "geometry.pokevox.form.kingler_gmax": "fx-11.json", "geometry.pokevox.form.lapras_gmax": "fx-12.json", "geometry.pokevox.form.machamp_gmax": "fx-13.json", "geometry.namespace_magmar": "fx-14.json", "geometry.pokevox.form.meowth_gmax": "fx-15.json", "geometry.namespace_moltres": "fx-16.json", "geometry.namespace_muk": "fx-17.json", "geometry.pokevox.form.pikachu_gmax": "fx-18.json", "geometry.namespace_ponyta": "fx-19.json", "geometry.namespace_rapidash": "fx-20.json", "geometry.pokevox.form.snorlax_gmax": "fx-21.json", "geometry.pokevox.form.venusaur_gmax": "fx-22.json", "geometry.namespace_cyndaquil": "fx-23.json", "geometry.namespace_quilava": "fx-24.json", "geometry.namespace_typhlosion": "fx-25.json", "geometry.pokevox.form.typhlosion_hisuian": "fx-26.json"},icons={"bug~": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAMtJREFUeNpjZGBg+M8whAELiHj5IWJIOl5cYAXEAyDw/sMNsgxRkDgBZ3t4eDDMWPABLIaLjayOEiAooIGIAUoByEEgsGPHDjAbSGH1KLo6Sj0BAkzUik5iHQNSRy3HU80DoBBFTiqEkhxIfUaCwODxAMjhkKRD2GGwZEQtMCBJiOrFKDWSEHLowmKDkNig8AC6Y2AhjCyOT4xSwAiqiUEVGbn1wEABUD2AUpHBKoYh2ZR4cfTEkG0LMTEMcQCOgY+3vw5ZDzAO9eY0AA9kX/J1VGhIAAAAAElFTkSuQmCC", "dark": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAM9JREFUeNpjZGBg+M8whAELiEibNHtIOn5WXirEAyDw6tlbkjSvaCiAsz08PBgELDxQxGFi2NSBxLCxSQFiUsKIGCAXgCwGgR07doDZMBpZjIGhAKsYtQATpQZgCzlixcgNfYw8QE0ACmVcYsiOhcUGJY6nSgxgS1awJIMuBnL0hxMIzyDzB40HSElC1PAECzWSC3qIU+JRunkA3dEgxyCLwdjEitHdA4SSCSWlE1kegFUMQ7IpcffCvSHbFmJiGOIAHAPvn74bsh5gHOrNaQDVAFoZyNKGvgAAAABJRU5ErkJggg==", "drgn": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAARNJREFUeNpjZGBg+M8whAELiJi4Z2j6Id+FEeIBELh+5SNOhRMyOOBsDw8PBo2ADVjFkNWSKgbiY2PjApo6/IgYIAaADASBHTt2QNgZOzDE4HJkiIHMQ2YTC5hIiTJsIUKKGHqo4gthkvIAuQAUYuhJAyaGNRlm4A9hWOyQApgo8QDIQpilNzYEoIjhSoI0KYVSe6QZPr14hltVxg8w1bBAAM6GgRUfDmAoJ1YMm3nIsQCWxwH4JKQY8klJQsjJhdRYQteLTQyfRynOA9gsQRZDdhi6GLpamAPRxbDpJQYwgmribx5S+JPQIASgJMS14xkiBkACQ7YpcXvHlyHbFmJiGOIAHAOPGESHqPM/QTLxUI4CACHlmoq2wwlcAAAAAElFTkSuQmCC", "elec": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAQlJREFUeNpjZGBg+M8whAELiPjzSGFoOl7uAZj+D/TA/x8bBBD4xw8U7ODggKAJqUMSR+cjm0VQDTZzkDDIzSC3s+DynYeHB1GhgKHO4wVcbMeOHRD2BA8EG00fTjVYzNlRcAF7EsIFsGkgVh1IDO4AJHly2PgCE6cHQL6GhRQ+j+BTR64+UgKSCV/SICYZ4VUHSgYTDPDqAycPHGqIMYeF0uRDqlpq6CMuDwB9jRxaOzwQ0Y5PDJYZSSkIkO1Dz9SEzGEhtgQiVgw908FCGVsJhMxGNwuXOeiAEVoPMPw592FoVWJGAuCKjAVZYMg2JT6uejNk20JMDEMcgGPg1/1/Q9YDjEO9OQ0ACeQbJOsMyXUAAAAASUVORK5CYII=", "fary": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAMNJREFUeNpjZGBg+M8whAELiNj94fWQdLyrgCjEAyDw8N1nsg1KVlQE087OzgxRc+aQJEYukBfiRcQAJQDkKJCDQGDv3r1gNowmJEapJ0CAiVrRic0xxIoNqAdgoUqOGNUyMTVCHjkpEStGDcAIKkb/V04C5uJflMXEi20MeyW8yBIjLxezMTC251EvD4AzJtBx5IgNikw8UHmBhWoxgCVZECtGHQ8A09SQbUq83jc0mxJUzQMDGgPnn34Ysh5gHOrNaQD0QlmZOkuHgwAAAABJRU5ErkJggg==", "fght": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAOhJREFUeNpjZGBg+M8whAELiPjgxzokHS+w6TfEAyDw49Fv4jWe+IHC9/DwYNixYwcKf8WHA3B1yHx0NjZ9xAAOOVZEDJADQJZh8wRMHOZAEICJ78BhDrI+spIQuQBXaCGLg9j4QhZdLamAiVzHg0INFMoRAg4EkxtILUwdTB+1ABMlSYiYaMeW1MhNLnRLQoTUkJNUaOIBbCUTPEMilTDUDHGqeACbg9DFYJkXFx8Xm1TACKqJQRUZKfXAYACgegClIoNVDEMNgGPgKgPvkHS8NsNn8ovRQdWYe84gPkSd/xmShIZyFAAA2Jp2r4+AeagAAAAASUVORK5CYII=", "fire": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAM9JREFUeNpjZGBg+M8whAELiPi5wmZIOp494gjEAyDw/cYXkg3gqDiBwvfw8GDYsWMHXv4Ghw9Y9YHESQGcGjyIGKAEgCzH5glkcRgbJr6jAlMfRUmIUoAr9JDFsakhNdRp4gFYEsGXDLCpIUYfXTxATFIYskmIkBpqJCEmahdtsBIGFNoBBwTwJj2QWhDGp46mMYAtGWArldDZ1Eo+IMAIqolBFRk59cBAAlA9gFKRwSqGIdmUeLTy+ZBtCzExDHEAjoFX974NWQ8wDvXmNAAlX15G7fThTgAAAABJRU5ErkJggg==", "flyg": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAS9JREFUeNpjZGBg+M8whAELiNj94eGQdLyrgDzEAyBw98V3vIoTFBRQ+B4eHgw7duwA0xEzZqCoQ5YD0bj0wNTC2DA1yObhAsoSnIgYIBaADCcVIDsaBmD8BKjnYB5BliPGEyR7AASINRibekJ6QfKkOB4EmEhxDCh0QKG1IiODorSLnrSQkx9InBTzmUi1mFAywpZkaJlEwUmI8cwaBoE3r/GrVGgAUxkZFhD+hQVwMQEQGwrg8jA2ujooG1ssIOtFNhMbYBQRJS8PYEtWyCGI7AgQCAhoQMmcAQGYjkX2DKmxwEJJ9OKyDFkcXQ02OZBnkMXRAwFvTIBq4j17ehneEEpCgwyIAJOQi0sxIgZEoGlqSDYlbl6+NmTbQkwMQxyAY+Djo1dD1gOMQ705DQA+8IC1zcAM2QAAAABJRU5ErkJggg==", "ghst": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAPdJREFUeNpjZGBg+M8whAELiDiUtHlIOt5uni/EAyBw795bojVG7IgA0x4eHgwJQAji42Ijq8OlFwaQ1RECSkrCiBggBcAcCAI7duwAsyMYIohSB6ORxRZ4LEARJxUwkRt9oJAiJsSwycP0ossTG/oYeYAcAAphEITFACgUCQFYLIAAKOTJcTDVYgA9ykF8QskAFvIwjywAQqqUQuQmIWLEMDK/Bw2KUVJDHpYM8IU4NnXE6qWpB5AzIDY+cuZEV4fucGxipAJGUE0MqshIqQcGAwDVAygVGaxiGJJNie1n7gzZthATwxAH4Bh4/u3vkPUA41BvTgMAwCptn9V4pd8AAAAASUVORK5CYII=", "grnd": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAARdJREFUeNpjZGBg+M8whAELiHj9NmBIOl5UeAPEAyDw9vMDvIoVJE6AaQ8PD4YZCz7A+chiuNShs3fs2IFVDJt5uIAwrwIiBggBmCUgALMcZB+m2A6s6rABbPLoegl5AgSYSIkykIHoBmOzhBiL8dlBch4gFoBiAhbyIBoW7cSGFjJATzbkAiZSLUXnwxySkSAwcKXQg/M/Gd4+4cAd8hEQuiLhB4YcNrEHBzjgevCJYYsFZHUgNi7wWeYn8UkI2SL0WCCkDp9edM8TYwdZeQBkEbKh6HwYG5s6dAfh0kvIc7gAI6gmPr3HE5iE3g+pSkxYRpDB1GU7IgZAAkO2KfH07PMh2xZiYhjiABIDjz4NWQ8wDvXmNAD526RqZrDtwwAAAABJRU5ErkJggg==", "ice~": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAMJJREFUeNpjZGBg+M8whAELiFj/6uaQdHygmDrEAyDw8h35EZGgoABne3h4METMmAEXQ+ejqyMXiAsxImKAUgByzI4dO8A0zEMwNkw8AUme6kmIUoAckuhsdEdTEuo08wCxngPFBjWSD109AEtOgzoJkRsjg8YDsBIGlmFXoCUX9CREzWREtVIIPZSRxbBlZmoBUGH6H1SRUVIPDAQA1QMoFRmsYhiSTYlrV94P2bYQE8MQB+AYePzo3ZD1AONQb04DADDNTLneemYXAAAAAElFTkSuQmCC", "leaf": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAPpJREFUeNpjZGBg+M8whAELiJh/NW5IOj5RexHEAyBw8/MnojQ1GKwA0x4eHgwWHQJwPrIYNnWkiBED1Hn5EDFALABZBrIIBHbs2AFh72DAEIPLkSFGiidAgImcqAOH/IUIFMuwWYxLDOZofGIk5QFSAXK0g2IAFHroyQAmhpy84OoYPOCORhejiweQLYZ7BE+yQg9l5ORCaRJiITcJkSoGirWGjgiMmEQXo2kMoEQ5iWkWm15KzCPLA+iZDZ2P7DB0MWx60dWSkwcYQTUxqCIjth4YLABUD6BUZLCKYUg2JdZevT1k20JMDEMcgGPg6dMvQ9YDjEO9OQ0AJKCMBipSk+4AAAAASUVORK5CYII=", "none": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAFVJREFUeNrtlrENwEAIA++j71iJ8VmHkjop0nyfIrLkm8AnkOwF3AizATJTMnxVvQIAMyMVPiIAuBDHAhawgAUs8L2Jz2KQFOhuv9CvF1DbQSdLfU4/gV0N7rvuAeYAAAAASUVORK5CYII=", "nrml": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAOVJREFUeNpjZGBg+M8whAELiDhydPKQdLyNdS7EAyDw5PFTvIoDAhoYPDw8GDIyLDDYIIDORxcjVi+MTQjIyEojYoBYsGPHDrAFAQGonkKXwyYGYmMLEGzmkgKYqBGV2EIMXQzkQJiDCeklOQ8QC0AOQA9JXDGFnDRwOZYYs6jqAVI8SkzSQFZHLmAi13HkJCtK1FEtBpAtRE5SxHqM2OSHLQlS5AFkB8LYIMORxdH5MDY5YsQCRlBNDKrICNUDgw2A6gGUigxWMQzJpsTdC3eHbFuIiWGIA3AMfHn7ach6gHGoN6cBUn5vGABjF5QAAAAASUVORK5CYII=", "posn": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAASdJREFUeNpjZGBg+M8whAELiPhf1j4kHc/YVQnxAAj8fMSIW+WCAjjTw8ODYYeEB4o4XAybOnQ1OPRhZeMB7HL/ETFADAAZCgI7duyAWAClkcUYPHagiMMcQ0jfDoYCFDYpgIkUxdhCBVkMHxvuKTxmkZ0HiHI8MISQY4LYWIPpA8cOHkejqKWFB5AdTmzoIYc8uUmEKA9svynA8OojJ05FEVA6AQhBYMULhNiKFxK42TsiGBI8JLCaiawWWyyA5PEBse/fSYsBfFEOC2WQg5FDe4HHAgw12PQxoAUQ1ZMQtnQPsgxZHJ2PSw26eehqSMlj4LoAVI9t85+ONwkNRiDG/53Ba2MmIgZAAkO2KbHp9vsh2xZiYhjiABwDtz5+GLIeYBzqzWkAt7KVJJoisJEAAAAASUVORK5CYII=", "psch": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAQdJREFUeNpjZGBg+M8whAELiPjftnpIOp6xKhTiARD4eekuftULCuBMDw8Phh0SHijicDEgH8zesQNFDKsaLGwM83EAdj1lRAwQC0AGgwDccVAaRYyhAMPjBNXgUkfAEyDARGq0YTMUJAazHJ8+QmpIUYeSB4h2PDBkkGMCFgsQzg6CIYYsD9dHZCBRxQPIIQOzBD3awR5BSlrYkgkoCSHrw6mOCI+wUJSEgBbtSMATyiTECEXFKLkAOQnhSrfEqCFFHdkewGYoeoZDT1a41CDz4UkJh1kE6wJQPQaqyAjWA4MMgOoBlIoMVjEMyabEoy3nh2xbiIlhiANwDDx/LzZkPcA41JvTABl1h6LxtYvNAAAAAElFTkSuQmCC", "rock": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAN5JREFUeNpjZGBg+M8whAELiLh4Ln5IOl7faCHEAyDw/NJNkjQ7RByAsz08PBgqEn6giOMTA/GxsUkBknrqiBggF4AsBoEdO3aA2TCakJhDBPVigYlSA7CFHC4xmEeQY5Gc0MfIA+QCUIiiJxdiPQuLDUocT3EMgBwASyYdCziIyjcwdaToo3sSIiUAKPUECzWLNZiDkDM4NjFqeJ5iDyA7BsZGz6gwB6KLYdNLLmAE1cSgiozUemCgAageQKnIYBXDkGxKXFtzasi2hZgYhjgAx8D3Fz+HrAcYh3pzGgBxlHSnIngMjwAAAABJRU5ErkJggg==", "stl~": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAAPtJREFUeNpjZGBg+M8whAELiDh3ZvGQdLyRSSzEAyBw685VojUGBDSAaQ8PD4aMDAs4Hya2Y8cOFPX4xGBmkArUVLQRMUAKADkWZCkIwBwwYwbCMcgORAfYxKiShMgBoFCDOQg5BHGx8YnR1QPIyQEU8rgcBFODnESwidHdA8ghjy8N0zUJTT31g+HtIwGiNKxoKGBYcWECqtgFAWDewGQLWHhAxRjwioH0kAqE3/2gPAnhC1HkUgeiroAoMZgHaZaEQBYgOxxmITklEDWSFFmlELZQQhYjNRSp4gFhOeGh25R4eO7pkG0LMTEMcQCOgS9PPg9ZDzAO9eY0ALcmbWloyiQIAAAAAElFTkSuQmCC", "watr": "iVBORw0KGgoAAAANSUhEUgAAADAAAAAQCAYAAABQrvyxAAAAAXNSR0IArs4c6QAAANdJREFUeNpjZGBg+M8whAELiKja9mdIOr7NiwXiARB4d+sLUZomZHAweHh4MGgEbMBggwA6Hya2Y8cOFHPQxWD6iAVCajyIGKAUwDwCAiBHgdgeGxBsZEeiA3R9pHiCah6AAWTLiWHjE6O7B9CTCD41yCGNTWxAPICcFAipGfAkhMuRxFg+KJIQMaFNyONgMzJ2MFClHiDH8aBQg7FxlTTElkC45IkBjKCaGFSREVsPDBYAqgdQKjJYxTAkmxI3V9wfsm0hJoYhDsAx8O3p2yHrAcah3pwGAF/mYwe82DJPAAAAAElFTkSuQmCC"},db=[["bulbassaur",[["Normal"]]],["ivysaur",[["Normal"]]],["venusaur",[["Normal"],["Fêmea"],["Mega"],["Gigamax"]]],["charmander",[["Normal"]]],["charmeleon",[["Normal"]]],["charizard",[["Normal"],["Mega X"],["Mega Y"],["Gigamax"]]],["squirtle",[["Normal"]]],["wartortle",[["Normal"]]],["blastoise",[["Normal"],["Mega"],["Gigamax"]]],["caterpie",[["Normal"]]],["metapod",[["Normal"]]],["butterfree",[["Normal"],["Fêmea"],["Gigamax"]]],["weedle",[["Normal"]]],["kakuna",[["Normal"]]],["beedrill",[["Normal"],["Mega"]]],["pidgey",[["Normal"]]],["pidgeotto",[["Normal"]]],["pidgeot",[["Normal"],["Mega"]]],["rattata",[["Normal"],["Fêmea"]]],["raticate",[["Normal"],["Fêmea"]]],["spearow",[["Normal"]]],["fearow",[["Normal"]]],["ekans",[["Normal"]]],["arbok",[["Normal"]]],["pikachu",[["Normal"],["Fêmea"],["Gigamax"]]],["raichu",[["Normal"],["Fêmea"],["Mega X"],["Mega Y"]]],["sandshrew",[["Normal"]]],["sandslash",[["Normal"]]],["nidoran_f",[["Normal"]]],["nidorina",[["Normal"]]],["nidoqueen",[["Normal"]]],["nidoran_m",[["Normal"]]],["nidorino",[["Normal"]]],["nidoking",[["Normal"]]],["clefairy",[["Normal"]]],["clefable",[["Normal"],["Mega"]]],["vulpix",[["Normal"]]],["ninetales",[["Normal"]]],["jigglypuff",[["Normal"]]],["wigglytuff",[["Normal"]]],["zubat",[["Normal"],["Fêmea"]]],["golbat",[["Normal"],["Fêmea"]]],["oddish",[["Normal"]]],["gloom",[["Normal"],["Fêmea"]]],["vileplume",[["Normal"],["Fêmea"]]],["paras",[["Normal"]]],["parasect",[["Normal"]]],["venonat",[["Normal"]]],["venomoth",[["Normal"]]],["diglett",[["Normal"]]],["dugtrio",[["Normal"]]],["meowth",[["Normal"],["Gigamax"]]],["persian",[["Normal"]]],["psyduck",[["Normal"]]],["golduck",[["Normal"]]],["mankey",[["Normal"]]],["primeape",[["Normal"]]],["growlithe",[["Normal"]]],["arcanine",[["Normal"]]],["poliwag",[["Normal"]]],["poliwhirl",[["Normal"]]],["poliwrath",[["Normal"]]],["abra",[["Normal"]]],["kadabra",[["Normal"],["Fêmea"]]],["alakazam",[["Normal"],["Fêmea"],["Mega"]]],["machop",[["Normal"]]],["machoke",[["Normal"]]],["machamp",[["Normal"],["Gigamax"]]],["bellsprout",[["Normal"]]],["weepinbell",[["Normal"]]],["victreebel",[["Normal"],["Mega"]]],["tentacool",[["Normal"]]],["tentacruel",[["Normal"]]],["geodude",[["Normal"]]],["graveler",[["Normal"]]],["golem",[["Normal"]]],["ponyta",[["Normal"]]],["rapidash",[["Normal"]]],["slowpoke",[["Normal"]]],["slowbro",[["Normal"],["Mega"]]],["magnemite",[["Normal"]]],["magneton",[["Normal"]]],["farfetchd",[["Normal"]]],["doduo",[["Normal"]]],["dodrio",[["Normal"]]],["seel",[["Normal"]]],["dewgong",[["Normal"]]],["grimer",[["Normal"]]],["muk",[["Normal"]]],["shellder",[["Normal"]]],["cloyster",[["Normal"]]],["gastly",[["Normal"]]],["haunter",[["Normal"]]],["gengar",[["Normal"],["Mega"],["Gigamax"]]],["onix",[["Normal"]]],["drowzee",[["Normal"]]],["hypno",[["Normal"],["Fêmea"]]],["krabby",[["Normal"]]],["kingler",[["Normal"],["Gigamax"]]],["voltorb",[["Normal"]]],["electrode",[["Normal"]]],["exeggcute",[["Normal"]]],["exeggutor",[["Normal"]]],["cubone",[["Normal"]]],["marowak",[["Normal"]]],["hitmonlee",[["Normal"]]],["hitmonchan",[["Normal"]]],["lickitung",[["Normal"]]],["koffing",[["Normal"]]],["weezing",[["Normal"]]],["rhyhorn",[["Normal"],["Fêmea"]]],["rhydon",[["Normal"],["Fêmea"]]],["chansey",[["Normal"]]],["tangela",[["Normal"]]],["kangaskhan",[["Normal"],["Mega"]]],["horsea",[["Normal"]]],["seadra",[["Normal"]]],["goldeen",[["Normal"],["Fêmea"]]],["seaking",[["Normal"],["Fêmea"]]],["staryu",[["Normal"]]],["starmie",[["Normal"],["Mega"]]],["mr_mime",[["Normal"]]],["scyther",[["Normal"],["Fêmea"]]],["jynx",[["Normal"]]],["electabuzz",[["Normal"]]],["magmar",[["Normal"]]],["pinsir",[["Normal"],["Mega"]]],["tauros",[["Normal"]]],["magikarp",[["Normal"],["Fêmea"]]],["gyarados",[["Normal"],["Fêmea"],["Mega"]]],["lapras",[["Normal"],["Gigamax"]]],["ditto",[["Normal"]]],["eevee",[["Normal"],["Fêmea"],["Gigamax"]]],["vaporeon",[["Normal"]]],["jolteon",[["Normal"]]],["flareon",[["Normal"]]],["porygon",[["Normal"]]],["omanyte",[["Normal"]]],["omastar",[["Normal"]]],["kabuto",[["Normal"]]],["kabutops",[["Normal"]]],["aerodactyl",[["Normal"],["Mega"]]],["snorlax",[["Normal"],["Gigamax"]]],["articuno",[["Normal"]]],["zapdos",[["Normal"]]],["moltres",[["Normal"]]],["dratini",[["Normal"]]],["dragonair",[["Normal"]]],["dragonite",[["Normal"],["Mega"]]],["mewtwo",[["Normal"],["Mega X"],["Mega Y"]]],["mew",[["Normal"]]],["chikorita",[["Normal"]]],["bayleef",[["Normal"]]],["meganium",[["Normal"],["Fêmea"],["Mega"]]],["cyndaquil",[["Normal"]]],["quilava",[["Normal"]]],["typhlosion",[["Normal"],["Hisuian"]]],["totodile",[["Normal"]]],["croconaw",[["Normal"]]],["feraligatr",[["Normal"],["Mega"]]]];const $=s=>document.querySelector(s), PI=Math.PI, rad=PI/180, zero=[0,0,0], one=[1,1,1];
const faces={north:[6,2,0,4],south:[3,7,5,1],west:[2,3,1,0],east:[7,6,4,5],up:[7,3,2,6],down:[1,5,4,0]};
function transform(p,r=zero,s=one,v=zero){
 const [x,y,z]=r.map((angle,i)=>angle*rad*(i===1?1:-1)),A=Math.cos(x),B=Math.sin(x),C=Math.cos(y),D=Math.sin(y),E=Math.cos(z),F=Math.sin(z);
 const m=[C*E*s[0],(E*D*B-F*A)*s[1],(E*D*A+F*B)*s[2],0,C*F*s[0],(F*D*B+E*A)*s[1],(F*D*A-E*B)*s[2],0,-D*s[0],C*B*s[1],C*A*s[2],0];
 const q=point(m,p);
 for(let i=0;i<3;i++)m[i*4+3]=p[i]+v[i]-q[i];
 return m;
}
function point(m,[x,y,z]){
 return [m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]];
}
function combine(a,b){
 const m=[];
 for(let i=0;i<12;i+=4)for(let j=0;j<4;j++)m.push(a[i]*b[j]+a[i+1]*b[4+j]+a[i+2]*b[8+j]+(j===3?a[i+3]:0));
 return m;
}
// Only the flat submeshes checked against the model sheets use mirrored U.
const planarUV={
 charizard:/^(?:(?:mega_[xy]|gmax)_)?wing/,butterfree:/wing/,beedrill:/wing/,raichu:/ear/,
 clefairy:/^(ear|wing)/,clefable:/ear|wing/,zubat:/^(wing|ear)/,golbat:/^(wing|ear)/,
 venomoth:/wing/,meowth:/whisker|ear/,primeape:/^ear/,mankey:/^ear/,
 kadabra:/^(ear|whisker)/,alakazam:/^(ear|whisker)/,bellsprout:/^leaf/,
 weepinbell:/^leaf/,victreebel:/^leaf/,gengar:/^(?:mega_)?ear/,abra:/^ear/,aerodactyl:/^mega_wing/,zapdos:/^wing/,dratini:/^fin/,dragonair:/^ear/,vaporeon:/^ear/,flareon:/^ear/,jolteon:/^ear/,raticate:/whisker/,persian:/whisker/,kabutops:/^scythe/,scyther:/^(blade|wing)/,
 jynx:/^(hair|skirt)/,mr_mime:/^hair/,gyarados:/^(head|cheek_fin)/
};
// Correções locais por peça. Os nomes incluem a forma quando o modelo difere.
const reversePanelU={
 raticate:/^female_eye_/,
 pikachu:/^gmax_(ear_|tail_bolt)/,
 raichu:/^mega_[xy]_tail_/,
 meowth:/^tail_curl$/,
 alakazam:/^mega_(beard|moustache)/,
 dewgong:/^fluke_/,
 vaporeon:/^fluke_(left|right)$/,
 rhyhorn:/^(female_)?eye_/,
 goldeen:/^(female_)?(caudal_tip|dorsal|pectoral)/,
 seaking:/^(female_)?(caudal_tip|dorsal|pectoral|pelvic)/,
 gyarados:/^mega_(tail_fin|cheek_fin|pelvic|rear_sail|sail|spine)/,
 aerodactyl:/^wing/,
 dragonite:/^(?:mega_back_)?wing/,
 meganium:/^mega_antenna_/
};
function adjustMapping(o,c,b,species){
 const name=b.name.slice(species.length+1);
 const swap=species==='blastoise'&&/^((mega|gmax)_cannon_)/.test(name)||
  species==='golbat'&&/^(female_)?body$/.test(name)&&c.size[0]<3&&c.size[1]>9||
  species==='gengar'&&name==='gmax_body'&&c.size[0]<6&&c.size[1]>15;
 if(swap&&o.solid){
  for(const side of o.sides){
   if(side[0]===faces.east)side[0]=faces.west;
   else if(side[0]===faces.west)side[0]=faces.east;
  }
 }
 if(!o.solid&&reversePanelU[species]?.test(name)){
  for(const side of o.sides){
   const [a,b,c,d]=side[0];side[0]=[b,a,d,c];
  }
 }
 return o;
}
function cube(c,b,species){
 const part=b.name.slice(species.length+1).replace(/^female_/,"");
 const flipPanel=c.size[2]===0&&b.name.startsWith(species+'_')&&planarUV[species]?.test(part);
 const flipTail=species==='gyarados'&&c.size[0]===0&&part==='tail_fin';
 const rot=transform(c.pivot||c.origin.map((v,i)=>v+c.size[i]/2),c.rotation),grow=c.inflate??b.inflate??0;
 const pts=Array.from({length:8},(_,i)=>point(rot,c.origin.map((v,j)=>v+((i&(4>>j))?c.size[j]+grow:-grow))));
 let uv=c.uv;
 if(Array.isArray(uv)){
  const [u,v]=uv,[x,y,z]=c.size;
  const table={east:[u,v+z,z,y],north:[u+z,v+z,x,y],west:[u+z+x,v+z,z,y],south:[u+z*2+x,v+z,x,y],up:[u+z+x,v+z,-x,-z],down:[u+z+x*2,v,-x,z]};
  const mirror=c.mirror??b.mirror;
  if(mirror)[table.east,table.west]=[table.west,table.east];
  uv={};
  for(const [k,[l,t,w,h]] of Object.entries(table))uv[k]={uv:[mirror?l+w:l,t],uv_size:[mirror?-w:w,h]};
 }
 const eyePlane=/eye|pupil|iris/i.test(b.name);
 return {pts,sides:Object.entries(uv||{}).filter(([k,t])=>faces[k]&&t.uv_size?.every(Boolean)).map(([k,t])=>[(flipTail||(eyePlane||flipPanel)&&(k==="north"||k==="south")) ? [faces[k][1],faces[k][0],faces[k][3],faces[k][2]] : faces[k],...t.uv,...t.uv_size,((t.uv_rotation||0)/90+4)%4]),solid:c.size.every(Boolean)};
}
function expression(v){
 if(typeof v==='number')return ()=>v;
 const tokens=String(v).replace(/query.anim_time|q.anim_time/g,'t').replaceAll('math.','').match(/sin|cos|t|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[^\s]/gi);
 let i=0;
 function term(){
  const a=tokens[i++];
  if(a==='t')return t=>t;
  if(a==='-'){const f=term();return t=>-f(t)}
  if(a==='sin'||a==='cos'){const f=term();return t=>Math[a](f(t)*rad)}
  if(a==='('){const f=parse(0);if(tokens[i++]!==')')throw Error(v);return f}
  if(!Number.isFinite(+a))throw Error(v);
  return ()=>+a;
 }
 function parse(n){
  let f=term();
  while(i<tokens.length){
   const op=tokens[i],priority=({'+':1,'-':1,'*':2,'/':2})[op];
   if(!priority||priority<=n)break;
   i++;
   const l=f,r=parse(priority);
   f=op==='+'?t=>l(t)+r(t):op==='-'?t=>l(t)-r(t):op==='*'?t=>l(t)*r(t):t=>l(t)/r(t);
  }
  return f;
 }
 const f=parse(0);if(i!==tokens.length)throw Error(v);return f;
}
function vector(a){
 const fs=(Array.isArray(a)?a:[a,a,a]).map(expression);
 return t=>fs.map(f=>f(t));
}
function track(o){
 if(!o||Array.isArray(o)||typeof o!=='object')return vector(o);
 const keys=Object.entries(o).map(([k,v])=>({t:+k,start:vector(v.pre??v.post??v),end:vector(v.post??v),curve:v.lerp_mode==='catmullrom'})).sort((a,b)=>a.t-b.t);
 return t=>{
  let l=0,r=keys.length;
  while(l<r){const m=(l+r)>>1;if(keys[m].t<=t)l=m+1;else r=m}
  if(!l)return keys[0].start(t);
  if(l===keys.length)return keys[l-1].end(t);
  const a=keys[l-1],b=keys[l],u=(t-a.t)/(b.t-a.t),p=a.end(t),q=b.start(t);
  if(!a.curve&&!b.curve)return p.map((v,i)=>v+(q[i]-v)*u);
  const prev=keys[l-2]?.end(t)||p,next=keys[l+1]?.start(t)||q;
  return p.map((v,i)=>v+.5*u*(q[i]-prev[i]+u*(2*prev[i]-5*v+4*q[i]-next[i]+u*(3*(v-q[i])+next[i]-prev[i]))));
 }
}
async function texture(raw){
 const im=new Image();im.src='data:image/png;base64,'+raw;
 await im.decode();
 const c=document.createElement('canvas');c.width=im.width;c.height=im.height;
 const ctx=c.getContext('2d');ctx.drawImage(im,0,0);return ctx.getImageData(0,0,c.width,c.height);
}
async function model(id,form=0){
 const response=await fetch('/media/models/pokevox/'+(id+1)+'-'+form+'.bin');
 if(!response.ok||!response.body)throw new Error('Modelo indisponível');
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
 const [desc,bones,pics,clips]=await new Response(stream).json();
 clips.base=[1,{}];
 const rig={};
 for(const b of bones)rig[b.name]={...b,boxes:(b.cubes||[]).map(c=>adjustMapping(cube(c,b,db[id][0]),c,b,db[id][0]))};
 const textures=await Promise.all(pics.map(texture)),compiled={};
 const stripFile=flipbooks[desc.identifier];
 const strip=stripFile?await fetch('/media/models/pokevox/'+stripFile).then(response=>response.json()):null;
 const frames=strip?await Promise.all(strip[1].map(sequence=>Promise.all(sequence.map(texture)))):null;
 function pose(action,t){
  if(!compiled[action]){
   const tracks={};
   for(const [n,vals] of Object.entries(clips[action][1])){
    tracks[n]={};
    for(const [key,v] of Object.entries(vals))tracks[n][key]=track(v);
   }
   compiled[action]=tracks;
  }
  const matrices={},objects=[];
  function matrix(b){
   if(matrices[b.name])return matrices[b.name];
   const tr=compiled[action][b.name],r=tr?.rotation?.(t)||zero;
   const local=transform(b.pivot||zero,b.rotation?b.rotation.map((x,i)=>x+r[i]):r,tr?.scale?.(t),tr?.position?.(t));
   return matrices[b.name]=rig[b.parent]?combine(matrix(rig[b.parent]),local):local;
  }
  for(const b of Object.values(rig)){
   if(!b.boxes.length||b.name.endsWith("_atlas_face_0_ditto"))continue;
   const m=matrix(b);
   for(const box of b.boxes)objects.push({...box,pts:box.pts.map(p=>point(m,p))});
  }
  return objects;
 }
 return {desc,pose,textures,clips,frames,gigamax:db[id][1][form][0]==='Gigamax',fps:strip?.[0]};
}
function project(objects,yaw,pitch){
 const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.cos(pitch),v=Math.sin(pitch);
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 const boxes=[];
 for(const box of objects){
  const pts=box.pts.map(([x,y,z])=>{const d=x*s-z*c;return [-x*c-z*s,-y*u+d*v,d*u+y*v]});
  if(!box.sides.length||pts.every(p=>Math.hypot(p[0]-pts[0][0],p[1]-pts[0][1])<.001))continue;
  for(const [x,y] of pts){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  boxes.push({...box,pts});
 }
 return {boxes,rect:[x0,y0,x1,y1]};
}
function draw(canvas,m,frame,variant=0,zoom=1,rect=frame.rect,elapsed=0){
 const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d'),img=ctx.createImageData(w,h),out=img.data,depth=new Float32Array(w*h).fill(-Infinity);
 const [x0,y0,x1,y1]=rect,scale=zoom*Math.min(w/(x1-x0),h/(y1-y0))*.91;
 const frames=m.fxEnabled===false?null:m.frames?.[variant];
 const texture=frames?frames[Math.floor(Math.max(0,elapsed)*m.fps)%frames.length]:m.textures[variant],raw=texture.data,tw=texture.width,th=texture.height,du=tw/m.desc.texture_width,dv=th/m.desc.texture_height;
 for(const box of frame.boxes){
  const verts=box.pts.map(([x,y,z])=>[(x-(x0+x1)/2)*scale+w/2,(y-(y0+y1)/2)*scale+h/2,z]);
  for(const [indices,U,V,W,H,rot] of box.sides){
   const [a,b,c,d]=indices.map(i=>verts[i]);
   const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],dx=d[0]-a[0],dy=d[1]-a[1],dz=d[2]-a[2],det=bx*dy-by*dx;
   if(Math.abs(det)<.0001)continue;
   const nx=(by*dz-bz*dy)*scale,ny=(bz*dx-bx*dz)*scale,nz=det;
   const light=.68+.43*Math.max(0,(-.45*nx-.66*ny+.6*nz)*Math.sign(det)/Math.hypot(nx,ny,nz));
   const left=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0],d[0]))),right=Math.min(w,Math.ceil(Math.max(a[0],b[0],c[0],d[0])));
   const top=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1],d[1]))),bottom=Math.min(h,Math.ceil(Math.max(a[1],b[1],c[1],d[1])));
   for(let y=top;y<bottom;y++)for(let x=left;x<right;x++){
    const X=x+.5-a[0],Y=y+.5-a[1],idx=y*w+x;
    let u=(X*dy-Y*dx)/det,v=(Y*bx-X*by)/det;
    if(u<0||v<0||u>=1||v>=1)continue;
    const z=a[2]+u*bz+v*dz;
    if(z<depth[idx]-1e-6)continue;
    for(let k=0;k<rot;k++){const temp=u;u=v;v=1-temp}
    const tx=Math.floor((U+Math.min(.9999999,Math.max(.0000001,u))*W)*du),ty=Math.floor((V+Math.min(.9999999,Math.max(.0000001,v))*H)*dv);
    if(tx<0||ty<0||tx>=tw||ty>=th)continue;
    const src=(ty*tw+tx)*4;
    if(raw[src+3]<64)continue;
    depth[idx]=z;
    const j=idx*4;
    out[j]=raw[src]*light;out[j+1]=raw[src+1]*light;out[j+2]=raw[src+2]*light;out[j+3]=255;
   }
  }
 }
 // Dilate the visible silhouette only, preserving the texture and inner edges.
 const darkPanel=canvas.closest('.screen,.stage')!==null;
 const outline=darkPanel?0xffffffff:0xff100c09;
 const wine=0xff381093;
 const inner=m.gigamax?Math.max(2,Math.round(Math.min(w,h)*.011)):0;
 const radius=inner+Math.max(1,Math.round(Math.min(w,h)*(darkPanel ? .008 : .006)));
 const pixels=new Uint32Array(out.buffer);
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){
  const i=y*w+x;
  if(depth[i]===-Infinity)continue;
  if(depth[i-1]!==-Infinity&&depth[i+1]!==-Infinity&&depth[i-w]!==-Infinity&&depth[i+w]!==-Infinity)continue;
  for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){
   if(dx*dx+dy*dy>radius*radius||x+dx<0||x+dx>=w)continue;
   const j=i+dy*w+dx;
   if(depth[j]!==-Infinity||pixels[j]===wine)continue;
   pixels[j]=inner&&dx*dx+dy*dy<=inner*inner?wine:outline;
  }
 }
 ctx.putImageData(img,0,0);
}

const typeMeta={
g:['Planta','leaf','48ad75'],p:['Veneno','posn','ac67d0'],f:['Fogo','fire','f17638'],w:['Água','watr','429de9'],v:['Voador','flyg','8595ce'],b:['Inseto','bug~','96af28'],n:['Normal','nrml','8c93a0'],e:['Elétrico','elec','e6ad15'],t:['Terra','grnd','cd874b'],a:['Fada','fary','e785b4'],l:['Lutador','fght','d55051'],s:['Psíquico','psch','ee6689'],r:['Pedra','rock','b79e52'],i:['Gelo','ice~','32afcb'],h:['Fantasma','ghst','725ba7'],d:['Dragão','drgn','526bc4'],m:['Aço','stl~','6990a3']};
const dexTypes=('gp gp gp f f fv w w w b b bv bp bp bp nv nv nv n n nv nv p p e e t t p p pt p p pt a a f f na na pv pv gp gp gp bg bg bp bp t t n n w w l l f f w w wl s s s l l l gp gp gp wp wp rt rt rt f f ws ws em em nv nv nv w wi p p w wi hp hp hp rt s s w w e e gs gs t t l l n p p tr tr n g n w w w w w ws sa bl is e f b n w wv wi n n w e f n rw rw rw rw rv n iv ev fv d d dv s s g g g f f f w w w').split(' ');
function badges(i){
 return [...dexTypes[i]].map(k=>{
  const [label,img,col]=typeMeta[k];
  return '<span class="type" style="--c:#'+col+'"><img src="data:image/png;base64,'+icons[img]+'" alt="">'+label+'</span>';
 }).join('');
}
for(const [key,[label]] of Object.entries(typeMeta).sort((a,b)=>a[1][0].localeCompare(b[1][0])))$('#kind').add(new Option(label,key));
const labels={idle:'Repouso',battle_idle:'Em batalha',walk:'Caminhar',run:'Correr',fly:'Voar',hover:'Pairar',swim:'Nadar',sleep:'Dormir',jump:'Pular',sit:'Sentar',blink:'Piscar',cry:'Grito',hurt:'Dano',attack:'Ataque',spc:'Ataque especial',status:'Efeito de status',faint:'Desmaiar',celebrate:'Comemorar',sniff:'Farejar',look_around:'Olhar ao redor',float:'Flutuar',glide:'Planar',takeoff:'Decolar',land:'Pousar',hang:'Pendurado',echolocate:'Ecolocalização',base:'Pose original (sem animação)'};
const viewer=$('#viewer'),large=$('#large'),form=$('#form'),action=$('#action'),clock=$('#time'),zoom=$('#zoom');
const color=['#79dfb9','#ff986e','#83cbff','#ffd458','#daaff6','#ffaabb'];
const family=i=>i<151?'Kanto':'Johto';
const title=i=>({bulbassaur:'Bulbasaur',nidoran_m:'Nidoran ♂',nidoran_f:'Nidoran ♀',mr_mime:'Mr. Mime',farfetchd:"Farfetch’d"})[db[i][0]]||db[i][0][0].toUpperCase()+db[i][0].slice(1);
const num=i=>'#'+String(i+1).padStart(3,'0');
const cards=[],cached=new Map();
let list=[],shiny=0,variant=0,current=0,player,revision=0,playing=true,t=0,yaw=.47,pitch=.17,bounds,dirty=true;
async function getModel(i,j){
 const k=i+'-'+j;
 if(!cached.has(k))cached.set(k,model(i,j));
 if(cached.size>15)cached.delete(cached.keys().next().value);
 return cached.get(k);
}
async function paint(card){
 const i=+card.dataset.id,j=+card.dataset.form,key=j+'-'+shiny;
 if(card.dataset.render===key)return;
 card.dataset.render=key;
 const m=await getModel(i,j);
 if(card.dataset.render!==key)return;
 draw(card.querySelector('canvas'),m,project(m.pose('idle',.12),.49,.19),shiny);
}
const visibleFX=new Map();
const fxObserver=new IntersectionObserver(entries=>{
 for(const {target:card,isIntersecting} of entries){
  if(!isIntersecting){visibleFX.delete(card);continue}
  const state={};
  visibleFX.set(card,state);
  getModel(+card.dataset.id,+card.dataset.form).then(m=>{
   if(!m.frames||visibleFX.get(card)!==state){if(visibleFX.get(card)===state)visibleFX.delete(card);return}
   state.model=m;
   state.frame=project(m.pose('idle',.12),.49,.19);
  });
 }
});
function animateTextures(now){
 requestAnimationFrame(animateTextures);
 if(viewer.open||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(const [card,state] of visibleFX){
  const m=state.model;
  if(!m||card===activeCard)continue;
  const tick=Math.floor(now*m.fps/1000);
  if(tick===state.tick)continue;
  state.tick=tick;
  draw(card.querySelector('canvas'),m,state.frame,shiny,1,state.frame.rect,now/1000);
 }
}
requestAnimationFrame(animateTextures);
const lazy=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)paint(e.target);
 }
},{rootMargin:'350px'});
let mode='',activeCard=null,serial=0;
function stopPreview(){
 serial++;
 if(!activeCard)return;
 const card=activeCard;
 activeCard=null;
 delete card.dataset.render;
 if(card.isConnected)paint(card);
}
function previewCard(card){
 if(viewer.open||activeCard===card)return;
 stopPreview();
 activeCard=card;
 const ticket=++serial;
 const i=+card.dataset.id,j=+card.dataset.form;
 getModel(i,j).then(m=>{
  if(ticket!==serial)return;
  const breaks=['look_around','sniff','blink','cry','celebrate','battle_idle'].filter(k=>m.clips[k]);
  const cv=card.querySelector('canvas'),initial=performance.now();
  let actionName='idle',start=initial,last=0,breakIndex=0;
  const duration=()=>m.clips[actionName][0]||2;
  const rect=project(m.pose('idle',.12),.49,.19).rect;
  function animate(now){
   if(ticket!==serial||viewer.open||!card.isConnected)return;
   requestAnimationFrame(animate);
   if(now-last<40)return;
   last=now;
   let elapsed=Math.max(0,now-start)/1000;
   if(breaks.length&&elapsed>=(actionName==='idle'?Math.max(2,Math.min(4,duration())):duration())){
    actionName=actionName==='idle'?breaks[breakIndex++%breaks.length]:'idle';
    start=now;elapsed=0;
   }
   const frame=project(m.pose(actionName,elapsed%duration()),.49,.19);
   const fit=rect.map((v,k)=>k<2?Math.min(v,frame.rect[k]):Math.max(v,frame.rect[k]));
   draw(cv,m,frame,shiny,1,fit,(now-initial)/1000);
  }
  requestAnimationFrame(animate);
 });
}
function setMode(value){
 mode=value;
 $('#filter').value=$('#kind').value=$('#q').value='';
 for(const b of document.querySelectorAll('#modes button'))b.setAttribute('aria-pressed',b.dataset.mode===mode);
 $('#filter option[value=female]').hidden=!!mode;
 const featured=mode==='Mega'?[[5,1],[5,2],[149,1]]:mode==='Gigamax'?[[24,2],[5,3],[132,2]]:[[0,0],[3,0],[6,0]];
 startersFor(featured);
 filter();
}
function filter(){
 stopPreview();
 const q=$('#q').value.toLowerCase().replace(/[^a-z0-9]/g,''),f=$('#filter').value;
 list=[];$('#collection').replaceChildren();lazy.disconnect();fxObserver.disconnect();visibleFX.clear();
 for(const region of ['Kanto','Johto']){
  const group=document.createElement('section');
  group.innerHTML='<div class="label"><span class="badge">GERAÇÃO '+(region==='Kanto'?'01':'02')+'</span><h2>'+region+'</h2></div><div class="cards"></div>';
  for(const card of cards){
   const i=+card.dataset.id,j=+card.dataset.form;
   const formTitle=db[i][1][j][0];
   if(mode?!formTitle.startsWith(mode):f==='female'&&formTitle!=='Fêmea')continue;
   if(!dexTypes[i].includes($('#kind').value)||family(i)!==region||f&&f!=='female'&&f!==region)continue;
   if(q&&![title(i),num(i),db[i][0],card.textContent].some(s=>s.toLowerCase().replace(/[^a-z0-9]/g,'').includes(q)))continue;
   list.push(card);group.lastChild.append(card);lazy.observe(card);fxObserver.observe(card);
  }
  if(group.lastChild.childElementCount)$('#collection').append(group);
 }
 $('#count').textContent=list.length+(list.length===1?' forma':' formas');
 $('#none').hidden=!!list.length;
 for(const section of document.querySelectorAll('#collection section')){
  const badge=section.querySelector('.badge');
  badge.textContent+='   /   '+section.querySelectorAll('.card').length+' FORMAS';
 }
}
for(let i=0;i<db.length;i++)for(const [j,[name]] of db[i][1].entries()){
 const card=document.createElement('button');card.className='card';card.dataset.id=i;card.dataset.form=j;card.dataset.badge=name.split(" ")[0];
 card.style.setProperty('--accent','#'+typeMeta[dexTypes[i][0]][2]);
 card.innerHTML='<span class="art">'+(j?'<span class="formFlag">'+name+'</span>':'')+'<canvas width="352" height="320"></canvas><span class="mark">'+num(i)+'</span></span><span class="name">'+title(i)+'</span><span class="tags">'+badges(i)+'</span>';
 card.onclick=()=>openModel(card);
 card.onpointerenter=e=>{if(e.pointerType==='mouse')previewCard(card)};
 card.onpointerleave=()=>{if(activeCard===card)stopPreview()};
 card.onfocus=()=>{if(card.matches(':focus-visible'))previewCard(card)};
 card.onblur=()=>{if(activeCard===card)stopPreview()};
 cards.push(card);
}
cards.sort((a,b)=>a.dataset.id-b.dataset.id||Number(a.dataset.badge==='Fêmea')-Number(b.dataset.badge==='Fêmea'));
for(const button of document.querySelectorAll('#modes button'))button.onclick=()=>setMode(button.dataset.mode);
$('#kind').onchange=$('#q').oninput=$('#filter').onchange=filter;
$('.shiny').onclick=()=>{
 shiny=1-shiny;$('.shiny').setAttribute('aria-pressed',!!shiny);filter();
 if(preview&&inViewport(heroCanvas.getBoundingClientRect()))textureEffect(heroCanvas,shiny);
 const visible=list.filter(card=>inViewport(card.getBoundingClientRect())).slice(0,4);
 for(const card of visible)textureEffect(card.querySelector('canvas'),shiny,7);
};
$('#reset').onclick=()=>{$('#kind').value=$('#q').value=$('#filter').value='';filter()};
$('#random').onclick=()=>{if(!list.length)$('#reset').click();openModel(list[Math.floor(Math.random()*list.length)])};
function selectTexture(v){
 variant=v;$('#normal').setAttribute('aria-pressed',!v);$('#alt').setAttribute('aria-pressed',!!v);dirty=true;
}
function inViewport(rect){
 return rect.bottom>0&&rect.top<innerHeight&&rect.right>0&&rect.left<innerWidth;
}
function textureEffect(canvas,toShiny,count=14){
 const host=canvas.parentElement;
 host.querySelector(':scope > .texture-effect')?.remove();
 const frame=canvas.getBoundingClientRect(),base=host.getBoundingClientRect();
 if(!frame.width||!frame.height)return;
 const originX=frame.left-base.left-host.clientLeft+frame.width/2;
 const originY=frame.top-base.top-host.clientTop+frame.height/2;
 const radius=Math.min(frame.width,frame.height)*.47;
 const burst=document.createElement('span');
 burst.className='texture-effect';
 burst.dataset.variant=toShiny?'shiny':'normal';
 burst.setAttribute('aria-hidden','true');
 burst.style.cssText='left:'+originX+'px;top:'+originY+'px;--diameter:'+radius*2+'px';
 const ring=document.createElement('span');ring.className='texture-ring';burst.append(ring);
 if(!reduceMotion.matches){
  for(let i=0;i<count;i++){
   const angle=2*PI*i/count;
   const distance=radius*(.76+.27*(i%4)/3);
   const spark=document.createElement('span');spark.className='texture-spark';
   spark.style.setProperty('--x',Math.cos(angle)*distance+'px');
   spark.style.setProperty('--y',Math.sin(angle)*distance+'px');
   spark.style.setProperty('--delay',(i%3)*34+'ms');
   spark.style.setProperty('--size',Math.max(7,Math.min(18,radius/7))*(i%3===0?1:.66)+'px');
   burst.append(spark);
  }
 }
 burst.addEventListener('animationend',event=>{if(event.target===burst)burst.remove()});
 host.append(burst);
}
function switchTexture(value){
 if(value===variant)return;
 selectTexture(value);
 if(player)textureEffect(large,value);
}
let currentCard,fxTime=0;
function openModel(card){
 stopPreview();
 if(!list.includes(card))$('#reset').click();
 currentCard=card;
 const i=+card.dataset.id;
 current=i;
 viewer.style.setProperty('--accent',card.style.getPropertyValue('--accent'));
 $('#anime').textContent=num(i)+'  /  '+family(i);
 $('#focusname').textContent=title(i);$('#detailtypes').innerHTML=badges(i);
 $('#position').textContent=(list.indexOf(card)+1)+' / '+list.length;
 form.replaceChildren(...db[i][1].map(([f],j)=>new Option(f,j)));
 form.value=card.dataset.form;$('#formline').hidden=form.length<2;
 selectTexture(shiny);action.replaceChildren();
 if(!viewer.open)viewer.showModal();
 viewer.scrollTop=0;loadForm();
}
async function loadForm(){
 const request=++revision,last=action.value;
 viewer.dataset.ratingTarget='m'+(current+1)+'-'+form.value;
 viewer.dispatchEvent(new Event('model-selection'));
 large.parentElement.querySelector(':scope > .texture-effect')?.remove();
 player=null;large.getContext('2d').clearRect(0,0,600,600);
 const m=await getModel(current,+form.value).catch(()=>null);
 if(!m){
  if(request===revision)$('#anime').textContent='Modelo indisponível. Tente novamente.';
  return;
 }
 if(request!==revision)return;
 player={...m};
 $('#fx').hidden=!m.frames;
 player.fxEnabled=true;
 updateFX();
 action.replaceChildren(...Object.keys(labels).filter(k=>m.clips[k]).map(k=>new Option(labels[k],k)));
 action.value=m.clips[last]?last:(m.desc.identifier.endsWith('typhlosion_hisuian')?'battle_idle':'idle');
 resetView();changeAction();
}
function updateFX(){
 const fx=$('#fx');
 if(!player?.frames)return;
 fx.setAttribute('aria-pressed',player.fxEnabled);
 fx.textContent=(player.fxEnabled?'● Flipbook ligado':'○ Flipbook desligado')+' · '+player.frames[0].length+' quadros · '+player.fps+' fps';
}
$('#fx').onclick=()=>{if(player?.frames){player.fxEnabled=!player.fxEnabled;updateFX();dirty=true}};
function resetView(){yaw=.47;pitch=.17;zoom.value=100;bounds=null;dirty=true}
function play(state){playing=state;$('#play').textContent=action.value==='base'?'Pose':playing?'Pausar':'Reproduzir'}
function changeAction(){fxTime=t=0;clock.value=0;bounds=null;dirty=true;play(action.value!=='base');$('#play').disabled=clock.disabled=$('#speed').disabled=action.value==='base'}
function render(){
 const key=action.value,seconds=player.clips[key][0]||1;
 if(!bounds){
  bounds=[Infinity,Infinity,-Infinity,-Infinity];
  for(let k=0;k<=12;k++){
   const frame=project(player.pose(key,k*seconds/12),yaw,pitch);
   frame.rect.forEach((v,i)=>bounds[i]=i<2?Math.min(v,bounds[i]):Math.max(v,bounds[i]));
  }
 }
 draw(large,player,project(player.pose(key,t),yaw,pitch),variant,+zoom.value/100,bounds,fxTime);
 dirty=false;
}
let lastFrame=0;
function update(now){
 requestAnimationFrame(update);
 if(!viewer.open||!player||(!dirty&&(!playing||now-lastFrame<31)))return;
 const seconds=player.clips[action.value][0]||1;
 if(playing){const dt=Math.min(.08,(now-lastFrame)/1000)*Number($('#speed').value);fxTime+=dt;t=(t+dt)%seconds;clock.value=t*1000/seconds}
 lastFrame=now;render();
}
clock.oninput=()=>{if(!player)return;play(false);fxTime=t=clock.value*(player.clips[action.value][0]||1)/1000;dirty=true};
action.onchange=changeAction;form.onchange=()=>{
 const linked=list.find(c=>+c.dataset.id===current&&c.dataset.form===form.value);
 if(linked){currentCard=linked;$('#position').textContent=(list.indexOf(linked)+1)+' / '+list.length}
 loadForm();
};
$('#normal').onclick=()=>switchTexture(0);$('#alt').onclick=()=>switchTexture(1);
$('#play').onclick=()=>play(!playing);$('#fit').onclick=resetView;
zoom.oninput=()=>dirty=true;
function rotate(y,p){yaw=y;pitch=Math.max(-1.5,Math.min(1.5,p));bounds=null;dirty=true}
$('#front').onclick=()=>rotate(0,0);$('#back').onclick=()=>rotate(PI,0);$('#turn').onclick=()=>rotate(yaw+PI/4,pitch);
let drag;
large.onpointerdown=e=>{large.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
large.onpointermove=e=>{if(drag)rotate(drag[2]+(e.clientX-drag[0])*.012,drag[3]+(e.clientY-drag[1])*.009)};
large.onlostpointercapture=()=>drag=null;
large.onwheel=e=>{e.preventDefault();zoom.value=+zoom.value-Math.sign(e.deltaY)*10;dirty=true};
$('#save').onclick=()=>{
 if(!player)return;
 render();const c=document.createElement('canvas');c.width=c.height=1536;
 draw(c,player,project(player.pose(action.value,t),yaw,pitch),variant,+zoom.value/100,bounds,fxTime);
 const link=document.createElement('a');link.href=c.toDataURL();link.download=title(current)+'-'+(form.value==='0'?'':form.selectedOptions[0].text+'-')+(variant?'Shiny':'Normal')+'-'+action.value+'.png';link.click();
};
$('#close').onclick=()=>viewer.close();
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
function step(n){const v=variant;openModel(list[(list.indexOf(currentCard)+n+list.length)%list.length]);selectTexture(v)}
$('#prevSkin').onclick=()=>step(-1);$('#nextSkin').onclick=()=>step(1);
viewer.onkeydown=e=>{if(!['SELECT','INPUT'].includes(e.target.tagName)&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)};
requestAnimationFrame(update);

let selected=0,preview,heroTime=0;
async function choose(i,j){
 selected=cards.find(c=>+c.dataset.id===i&&+c.dataset.form===j);
 const picked=selected;
 $('#code').textContent='Nº '+num(i).slice(1)+'   /   '+family(i)+(j?'   /   '+db[i][1][j][0]:'');
 $('h1').textContent=title(i);$('#types').innerHTML=badges(i);
 for(const b of document.querySelectorAll('#starters button'))b.setAttribute('aria-pressed',b.dataset.index===i+'-'+j);
 const m=await getModel(i,j);
 if(selected===picked){preview=m;heroTime=0;lastHero=null}
}
function startersFor(choices){
 $('#starters').replaceChildren();
 $('#starters').setAttribute('aria-label','Destaques');
 for(const [i,j] of choices){
 const b=document.createElement('button');b.dataset.index=i+'-'+j;b.setAttribute('aria-label',title(i)+(j?' '+db[i][1][j][0]:''));
 const cv=document.createElement('canvas');cv.width=cv.height=148;b.append(cv);$('#starters').append(b);
 b.onclick=()=>choose(i,j);
 getModel(i,j).then(m=>draw(cv,m,project(m.pose('idle',0),-.45,.17)));
}
choose(...choices[0]);}
$('#inspect').onclick=()=>openModel(selected);
setMode('');
const heroCanvas=$('#cover');
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const tilt=.15;
const spinPeriod=12;
const framing=new WeakMap();
function heroBounds(m){
 if(framing.has(m))return framing.get(m);
 let radius=0,top=Infinity,bottom=-Infinity;
 const duration=m.clips.idle[0]||1;
 // Measure the swept volume around the model's vertical axis once per form.
 for(let step=0;step<32;step++){
  for(const box of m.pose('idle',duration*step/32)){
   if(!box.sides.length)continue;
   for(const [x,y,z] of box.pts){
    const r=Math.hypot(x,z),center=-y*Math.cos(tilt),reach=r*Math.sin(tilt);
    radius=Math.max(radius,r);
    top=Math.min(top,center-reach);
    bottom=Math.max(bottom,center+reach);
   }
  }
 }
 const rect=[-radius,top,radius,bottom];
 framing.set(m,rect);
 return rect;
}
let lastHero=null,previousShiny=-1;
function heroLoop(now){
 requestAnimationFrame(heroLoop);
 if(!preview||viewer.open||document.hidden||window.scrollY>490){lastHero=null;return}
 const still=reduceMotion.matches;
 if(still&&lastHero!==null&&previousShiny===shiny)return;
 if(lastHero!==null&&now-lastHero<15)return;
 if(lastHero!==null&&!still)heroTime+=Math.min(.075,(now-lastHero)/1000);
 lastHero=now;previousShiny=shiny;
 const phase=still?0:heroTime;
 const pose=preview.pose('idle',phase%(preview.clips.idle[0]||1));
 const yaw=-.51+phase*2*PI/spinPeriod;
 draw(heroCanvas,preview,project(pose,yaw,tilt),shiny,1,heroBounds(preview),phase);
}
requestAnimationFrame(heroLoop);
