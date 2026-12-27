"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended:true }));

const clear = {
    "artist":{ "0":{ id:"0", name:"未設定", detail:"" } },
    "album":{ "0":{ id:"0", name:"未設定", artist:"0", detail:"" } },
    "music":{}
}

let artist = {
        "0":{ id:"0", name:"未設定", detail:"" },
        "1":{ id:"1", name:"サカナクション", detail:"文学性の高い歌詞とEDMやロックを融合させたサウンド、そして最先端の演出によるライブパフォーマンスで人気を誇る日本の5人組ロックバンド。" },
        "2":{ id:"2", name:"相対性理論", detail:"脱力感のあるボーカルと中毒性の高い詞曲・実験的サウンドが光る日本のポップ／オルタナティヴ・ロックバンド。" }
};
let album = {
        "0":{ id:"0", name:"未設定", artist:"0", detail:"" },
        "1":{ id:"1", name:"GO TO THE FUTURE", artist:"1", detail:"2007年5月9日にリリースされたサカナクションのファーストアルバム。" },
        "2":{ id:"2", name:"シフォン主義", artist:"2", detail:"2007年6月15日に自主制作盤として発表された相対性理論のファーストアルバム。" }
};
let music = {
        "1":{ id:"1", name:"三日月サンセット", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの1曲目。" },
        "2":{ id:"2", name:"インナーワールド", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの2曲目。" },
        "3":{ id:"3", name:"あめふら", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの3曲目。" },
        "4":{ id:"4", name:"GO TO THE FUTURE", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの4曲目。" },
        "5":{ id:"5", name:"フクロウ", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの5曲目。" },
        "6":{ id:"6", name:"開花", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの6曲目。" },
        "7":{ id:"7", name:"白波トップウォーター", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの7曲目。" },
        "8":{ id:"8", name:"夜の東側", artist:"1", album:"1", detail:"アルバムGO TO THE FUTUREの8曲目。" },
        "9":{ id:"9", name:"スマトラ警備隊", artist:"2", album:"2", detail:"アルバム シフォン主義の1曲目。" },
        "10":{ id:"10", name:"LOVEずっきゅん", artist:"2", album:"2", detail:"アルバム シフォン主義の2曲目。" },
        "11":{ id:"11", name:"夏の黄金比", artist:"2", album:"2", detail:"アルバム シフォン主義の3曲目。" },
        "12":{ id:"12", name:"おはようオーパーツ", artist:"2", album:"2", detail:"アルバム シフォン主義の4曲目。" },
        "13":{ id:"13", name:"元素紀行", artist:"2", album:"2", detail:"アルバム シフォン主義の5曲目。" }
};

let artist_last_id = 2;
let album_last_id = 2;
let music_last_id = 13;

app.get("/", (req, res) => {
    res.render('app9_home')
})

app.get("/clear", (req, res) => {
    res.render('app9_clear')
})

app.post("/clear", (req, res) => {
    artist = clear["artist"];
    album = clear["album"];
    music = clear["music"];
    res.redirect("/")
})

//artist

app.get("/artist", (req, res) => {
    res.render('app9_artist_view', {data:artist})
})

app.get("/artist/detail/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = artist[current_id];
    res.render('app9_artist_detail', {data:detail})
})

app.get("/artist/add", (req, res) => {
    res.render('app9_artist_add')
})

app.post("/artist/add", (req, res) => {
    artist_last_id += 1;
    const add_id = String(artist_last_id);
    const add_name = String(req.body.name);
    const add_detail = String(req.body.detail);
    artist[add_id] = {id:add_id, name:add_name, detail:add_detail};
    res.redirect("/artist")
})

app.get("/artist/edit/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = artist[current_id];
    res.render('app9_artist_edit', {data:detail})
})

app.post("/artist/edit/:id", (req, res) => {
    const edit_id = String(req.params.id);
    const edit_name = String(req.body.name);
    const edit_detail = String(req.body.detail);
    artist[edit_id] = {id:edit_id, name:edit_name, detail:edit_detail};
    res.redirect("/artist")
})

app.get("/artist/delete/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = artist[current_id];
    res.render('app9_artist_delete', {data:detail})
})

app.post("/artist/delete/:id", (req, res) => {
    const delete_id = String(req.params.id);
    delete artist[delete_id];
    //artist以外のオブジェクトからも削除（未設定化）する
    for (let row of Object.values(album)) {
        if (row.artist == delete_id) {
            album[row.id].artist = 0;
        }
    }
    for (let row of Object.values(music)) {
        if (row.artist == delete_id) {
            music[row.id].artist = 0;
        }
    }
    res.redirect("/artist")
})

//album

app.get("/album", (req, res) => {
    let artist_q = req.query.artist; //artistクエリを受け取る
    if(!artist_q) artist_q = "all"; //artistクエリがない場合allとする
    res.render('app9_album_view', {data:album, artist:artist_q})
})

app.get("/album/detail/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = album[current_id];
    const artistname = "アルバム"; //artistname
    res.render('app9_album_detail', {data:detail, artist:artistname}) //アーティストの閲覧用にartistnameを渡す
})

app.get("/album/add", (req, res) => {
    res.render('app9_album_add', {artist:artist}) //アーティストの編集用にartistを渡す
})

app.post("/album/add", (req, res) => {
    album_last_id += 1;
    const add_id = String(album_last_id);
    const add_name = String(req.body.name);
    const add_artist = String(req.body.artist); //アーティストの編集反映
    const add_detail = String(req.body.detail);
    album[add_id] = {id:add_id, name:add_name, artist:add_artist, detail:add_detail}; //アーティストの編集反映
    res.redirect("/album")
})

app.get("/album/edit/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = album[current_id];
    res.render('app9_album_edit', {data:detail, artist:artist}) //アーティストの編集用にartistを渡す
})

app.post("/album/edit/:id", (req, res) => {
    const edit_id = String(req.params.id);
    const edit_name = String(req.body.name);
    const edit_artist = String(req.body.artist); //アーティストの編集反映
    const edit_detail = String(req.body.detail);
    album[edit_id] = {id:edit_id, name:edit_name, artist:edit_artist, detail:edit_detail}; //アーティストの編集反映
    res.redirect("/album")
})

app.get("/album/delete/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = album[current_id];
    res.render('app9_album_delete', {data:detail})
})

app.post("/album/delete/:id", (req, res) => {
    const delete_id = String(req.params.id);
    delete album[delete_id];
    //album以外のオブジェクトからも削除（未設定化）する
    for (let row of Object.values(music)) {
        if (row.album == delete_id) {
            music[row.id].album = 0;
        }
    }
    console.log(album);
    res.redirect("/album")
})

//music

app.get("/music", (req, res) => {
    let artist_q = req.query.artist; //artistクエリを受け取る
    if(!artist_q) artist_q = "all"; //artistクエリがない場合allとする
    let album_q = req.query.album; //albumクエリを受け取る
    if(!album_q) album_q = "all"; //albumクエリがない場合allとする
    res.render('app9_music_view', {data:music, artist:artist_q, album:album_q})
})

app.get("/music/detail/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = music[current_id];
    const artistname = "アーティスト"; //artistname
    const albumname = "アルバム"; //albumname
    res.render('app9_music_detail', {data:detail, artist:artistname, album:albumname}) //アーティストの閲覧用にartistname，アルバムの閲覧用にalbumnameを渡す
})

app.get("/music/add", (req, res) => {
    res.render('app9_music_add', {artist:artist, album:album}) //アーティストの編集用にartist，アルバムの編集用にalbumを渡す
})

app.post("/music/add", (req, res) => {
    music_last_id += 1;
    const add_id = String(music_last_id);
    const add_name = String(req.body.name);
    const add_artist = String(req.body.artist);
    const add_album = String(req.body.album);
    const add_detail = String(req.body.detail);
    music[add_id] = {id:add_id, name:add_name, artist:add_artist, album:add_album, detail:add_detail};
    res.redirect("/music")
})

app.get("/music/edit/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = music[current_id];
    res.render('app9_music_edit', {data:detail, artist:artist, album:album}) //アーティストの編集用にartist，アルバムの編集用にalbumを渡す
})

app.post("/music/edit/:id", (req, res) => {
    const edit_id = String(req.params.id);
    const edit_name = String(req.body.name);
    const edit_artist = String(req.body.artist);
    const edit_album = String(req.body.album);
    const edit_detail = String(req.body.detail);
    music[edit_id] = {id:edit_id, name:edit_name, artist:edit_artist, album:edit_album, detail:edit_detail};
    res.redirect("/music")
})

app.get("/music/delete/:id", (req, res) => {
    const current_id = req.params.id;
    const detail = music[current_id];
    res.render('app9_music_delete', {data:detail})
})

app.post("/music/delete/:id", (req, res) => {
    const delete_id = String(req.params.id);
    delete music[delete_id];
    console.log(music);
    res.redirect("/music")
})



app.use( (req, res, next) => {
  res.status(404).send('ページが見つかりません');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));