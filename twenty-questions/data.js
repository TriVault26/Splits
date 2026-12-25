// Example people and questions. Add your own: ['Name', 'Facts to help the keeper answer.']
const PEOPLE = {
  'Kiwis': [
    ['Jacinda Ardern', 'Woman, born 1980 in Hamilton. Prime Minister of New Zealand from 2017 to 2023.'],
    ['Peter Jackson', 'Man, born 1961 near Wellington. Directed The Lord of the Rings and The Hobbit films.'],
    ['Lorde', 'Woman, born 1996 in Auckland. Singer who broke through as a teenager with Royals.'],
    ['Taika Waititi', 'Man, born 1975. Made Boy, Hunt for the Wilderpeople and Thor: Ragnarok. Won an Oscar for Jojo Rabbit.'],
    ['Edmund Hillary', 'Man, 1919 to 2008. Climbed Everest with Tenzing Norgay in 1953. On the $5 note.'],
    ['Jonah Lomu', 'Man, 1975 to 2015. All Blacks wing and star of the 1995 Rugby World Cup.'],
    ['Lisa Carrington', 'Woman, born 1989 in Tauranga. Sprint kayaker with eight Olympic golds.'],
    ['Ernest Rutherford', 'Man, 1871 to 1937. Physicist who discovered the atomic nucleus. Nobel Prize winner, on the $100 note.'],
    ['Kate Sheppard', 'Woman, 1848 to 1934, born in England. Led the campaign that won women the vote in 1893. On the $10 note.'],
    ['Dan Carter', 'Man, born 1982. All Blacks first five-eighth and record Test points scorer.'],
    ['Hayden Wilde', 'Man, born 1997. Triathlete with Olympic bronze from Tokyo and silver from Paris.'],
    ['Valerie Adams', 'Woman, born 1984 in Rotorua. Shot putter with two Olympic golds.']
  ],
  'Sport': [
    ['Serena Williams', 'Woman, born 1981, American. Tennis player with 23 Grand Slam singles titles.'],
    ['Usain Bolt', 'Man, born 1986, Jamaican. Sprinter with eight Olympic golds.'],
    ['Lionel Messi', 'Man, born 1987, Argentinian. Footballer who won the 2022 World Cup.'],
    ['Muhammad Ali', 'Man, 1942 to 2016, American. Heavyweight boxing champion, born Cassius Clay.'],
    ['Simone Biles', 'Woman, born 1997, American. Gymnast with seven Olympic golds.'],
    ['Michael Jordan', 'Man, born 1963, American. Won six NBA titles with the Chicago Bulls. Starred in Space Jam.'],
    ['Eliud Kipchoge', 'Man, born 1984, Kenyan. Two-time Olympic marathon champion. Ran a marathon distance in under two hours in 2019.'],
    ['Tiger Woods', 'Man, born 1975, American. Golfer with 15 majors.'],
    ['Roger Federer', 'Man, born 1981, Swiss. Tennis player with 20 Grand Slam singles titles.'],
    ['Jan Frodeno', 'Man, born 1981, German. Triathlete with Olympic gold in 2008 and three Ironman world titles.'],
    ['Lewis Hamilton', 'Man, born 1985, British. Formula 1 driver with seven world titles.'],
    ['David Beckham', 'Man, born 1975, English. Footballer who played for Manchester United and Real Madrid. Married to Victoria.']
  ],
  'Music': [
    ['Taylor Swift', 'Woman, born 1989, American. Singer-songwriter behind 1989, Folklore and the Eras Tour.'],
    ['Freddie Mercury', 'Man, 1946 to 1991, born in Zanzibar. Lead singer of Queen, known for his moustache.'],
    ['Beyoncé', 'Woman, born 1981, American. Singer, first with Destiny’s Child. Married to Jay-Z.'],
    ['Elvis Presley', 'Man, 1935 to 1977, American. The King of Rock and Roll. Lived at Graceland.'],
    ['Adele', 'Woman, born 1988, English. Singer of Hello and Someone Like You.'],
    ['David Bowie', 'Man, 1947 to 2016, English. Singer of Space Oddity and Heroes. Also acted, including in Labyrinth.'],
    ['Dolly Parton', 'Woman, born 1946, American. Country singer who wrote Jolene and I Will Always Love You.'],
    ['Bob Marley', 'Man, 1945 to 1981, Jamaican. Reggae singer with the Wailers.'],
    ['Lady Gaga', 'Woman, born 1986, American. Singer and actor, in A Star Is Born. Once wore a dress made of meat.'],
    ['Ed Sheeran', 'Man, born 1991, English. Red-haired singer of Shape of You and Perfect.'],
    ['Mozart', 'Man, 1756 to 1791, Austrian. Composer who was already writing music as a small child.'],
    ['Whitney Houston', 'Woman, 1963 to 2012, American. Singer who starred in The Bodyguard.']
  ],
  'Screen': [
    ['Tom Hanks', 'Man, born 1956, American. Actor in Forrest Gump and Cast Away. Voice of Woody in Toy Story.'],
    ['Meryl Streep', 'Woman, born 1949, American. Actor with three Oscars. In Mamma Mia! and The Devil Wears Prada.'],
    ['Dwayne Johnson', 'Man, born 1972, American. The Rock. Wrestler turned actor, and the voice of Maui in Moana.'],
    ['Audrey Hepburn', 'Woman, 1929 to 1993, born in Brussels. Actor in Breakfast at Tiffany’s and Roman Holiday.'],
    ['Robin Williams', 'Man, 1951 to 2014, American. Comedian and actor in Mrs Doubtfire. Voice of the Genie in Aladdin.'],
    ['Margot Robbie', 'Woman, born 1990, Australian. Actor in Barbie, once in Neighbours.'],
    ['Leonardo DiCaprio', 'Man, born 1974, American. Actor in Titanic. Won an Oscar for The Revenant.'],
    ['Oprah Winfrey', 'Woman, born 1954, American. Talk show host and billionaire.'],
    ['David Attenborough', 'Man, born 1926, English. Broadcaster who narrates nature documentaries.'],
    ['Charlie Chaplin', 'Man, 1889 to 1977, English. Silent film star with a bowler hat, cane and small moustache.'],
    ['Emma Watson', 'Woman, born 1990 in Paris, British. Actor who played Hermione in Harry Potter.'],
    ['Gordon Ramsay', 'Man, born 1966, born in Scotland. Chef known for swearing on Hell’s Kitchen.']
  ],
  'History': [
    ['Cleopatra', 'Woman, 69 to 30 BC. Queen of Egypt, linked with Julius Caesar and Mark Antony.'],
    ['Albert Einstein', 'Man, 1879 to 1955, born in Germany. Physicist behind relativity. Famous wild hair.'],
    ['Marie Curie', 'Woman, 1867 to 1934, born in Poland. Scientist who studied radioactivity and won two Nobel Prizes.'],
    ['Nelson Mandela', 'Man, 1918 to 2013, South African. Spent 27 years in prison, then became president.'],
    ['Queen Elizabeth II', 'Woman, 1926 to 2022, British. Reigned for 70 years. Loved corgis and horses.'],
    ['Leonardo da Vinci', 'Man, 1452 to 1519, Italian. Painted the Mona Lisa and sketched flying machines.'],
    ['William Shakespeare', 'Man, 1564 to 1616, English. Wrote Hamlet and Romeo and Juliet.'],
    ['Napoleon Bonaparte', 'Man, 1769 to 1821, born in Corsica. French emperor, beaten at Waterloo.'],
    ['Frida Kahlo', 'Woman, 1907 to 1954, Mexican. Painter known for self-portraits and strong eyebrows.'],
    ['Amelia Earhart', 'Woman, born 1897, American. First woman to fly solo across the Atlantic. Vanished in 1937.'],
    ['Neil Armstrong', 'Man, 1930 to 2012, American. First person to walk on the Moon, in 1969.'],
    ['Rosa Parks', 'Woman, 1913 to 2005, American. Refused to give up her bus seat in 1955.']
  ],
  'Fictional': [
    ['Harry Potter', 'Male, English, fictional. Wizard with glasses and a lightning scar. From books and films.'],
    ['Sherlock Holmes', 'Male, English, fictional. Detective at 221B Baker Street. From books, films and TV.'],
    ['Shrek', 'Male, fictional. Green ogre who lives in a swamp. From animated films, first a picture book.'],
    ['Homer Simpson', 'Male, American, fictional. Cartoon dad who loves doughnuts and works at a nuclear plant.'],
    ['Wonder Woman', 'Female, fictional. Amazon superhero with a golden lasso. From comics, TV and films.'],
    ['Batman', 'Male, American, fictional. Bruce Wayne of Gotham City. No superpowers, plenty of money.'],
    ['Elsa', 'Female, fictional. Queen of Arendelle with ice powers. From Disney’s Frozen.'],
    ['Gandalf', 'Male, fictional. Wizard with a long beard and staff. From The Lord of the Rings.'],
    ['Barbie', 'Female, American, fictional. Doll launched in 1959, later in films. Has had many jobs.'],
    ['James Bond', 'Male, British, fictional. Secret agent 007. From books and films.'],
    ['Mary Poppins', 'Female, fictional. Magical nanny with a flying umbrella. From books, then a Disney musical.'],
    ['Darth Vader', 'Male, fictional. Star Wars villain in a black mask, and Luke Skywalker’s father.']
  ]
};

const QUESTIONS = {
  'Start here': [
    'Are they a real person?', 'Are they a woman?', 'Are they alive today?', 'Were they born after 1980?',
    'Are they from New Zealand or Australia?', 'Are they American?', 'Would most ten-year-olds know them?', 'Are they best known for entertaining people?'
  ],
  'Work': [
    'Are they known for sport?', 'Do they sing or play music?', 'Have they acted in films or on TV?', 'Are they known for politics or leading a country?',
    'Did they invent or discover something?', 'Have they written a book?', 'Do they work mostly in a team?', 'Did they get famous before they turned 20?'
  ],
  'Life': [
    'Are they European?', 'Have they ever been married?', 'Do they have children?', 'Were they born before 1900?',
    'Do people know them by one name?', 'Have they won an Olympic medal?', 'Have they won an Oscar or a Grammy?', 'Are they royal?'
  ],
  'Looks': [
    'Do they have dark hair?', 'Are they known for their hair?', 'Do they have a beard or moustache?', 'Do they wear glasses?',
    'Do they wear a uniform or costume?', 'Would you know them from their silhouette?', 'Are they taller than you?'
  ],
  'Getting close': [
    'Have we watched them together?', 'Would you want them at dinner?', 'Are they on any money or stamps?', 'Do they have magic or superpowers?',
    'Are they known for one big moment?', 'Would they beat us in a race?', 'Are they a goodie?', 'Do they have a famous partner?'
  ]
};
