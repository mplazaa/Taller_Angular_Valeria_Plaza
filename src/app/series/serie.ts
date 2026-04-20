export class Serie {
  id: number;
  name: string;
  channel: string;
  seasons: number;
  poster: string;
  description: string;
  webpage: string;

  constructor(
    id: number = 0,
    name: string = '',
    channel: string = '',
    seasons: number = 0,
    poster: string = '',
    description: string = '',
    webpage: string = ''
  ) {
    this.id = id;
    this.name = name;
    this.channel = channel;
    this.seasons = seasons;
    this.poster = poster;
    this.description = description;
    this.webpage = webpage;
  }
}