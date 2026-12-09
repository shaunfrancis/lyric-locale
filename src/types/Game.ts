export interface Game{
    id: number,
    day: string,
    song_id: number,
    title: string,
    lyrics: string,
    thumb: string,
    youtube_id?: string | null,
}