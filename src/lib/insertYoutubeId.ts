export default async function insertYoutubeId( song_id : number, youtube_id : string) : Promise<void> {
    console.log("inserting " + youtube_id + " into " + song_id);
    await fetch(process.env.TS_API_URL + '/make_game/insert_youtube_id.php', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( {song_id: song_id, youtube_id: youtube_id} )
    });
};