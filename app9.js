"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended:true }));

let artist = {
        "1":{ id:"1", name:"サカナクション", detail:"文学性の高い歌詞とEDMやロックを融合させたサウンド、そして最先端の演出によるライブパフォーマンスで人気を誇る日本の5人組ロックバンド。" },
        "2":{ id:"2", name:"相対性理論", detail:"脱力感のあるボーカルと中毒性の高い詞曲・実験的サウンドが光る日本のポップ／オルタナティヴ・ロックバンド。" }
};
let album = {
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



//artist

app.get("/artist", (req, res) => {
    res.render('app9_artist_view', {data:artist})
})

app.get("/artist/detail/:id", (req, res) => {
    const id = req.params.id;
    const detail = artist[id];
    res.render('app9_artist_detail', {data:detail})
})

app.get("/artist/add", (req, res) => {
    res.render('app9_artist_add')
})

app.post("/artist/add", (req, res) => {
    artist_last_id += 1;
    const id = String(artist_last_id);
    const name = String(req.body.name);
    const detail = String(req.body.detail);
    artist[id] = {id:id, name:name, detail:detail};
    console.log(artist);
    res.redirect("/artist")
})

app.get("/artist/edit/:id", (req, res) => {
    const id = req.params.id;
    const detail = artist[id];
    res.render('app9_artist_edit', {data:detail})
})

app.post("/artist/edit/:id", (req, res) => {
    const id = req.params.id;
    artist[id].id = String(req.params.id);
    artist[id].name = String(req.body.name);
    artist[id].detail = String(req.body.detail);
    console.log(artist);
    res.redirect("/artist")
})

app.get("/artist/delete/:id", (req, res) => {
    const id = req.params.id;
    const detail = artist[id];
    res.render('app9_artist_delete', {data:detail})
})

app.post("/artist/delete/:id", (req, res) => {
    const id = String(req.params.id);
    delete artist[id];
    console.log(artist);
    res.redirect("/artist")
})

//album

app.get("/album", (req, res) => {
    let artist_q = req.query.artist;
    if(!artist_q) artist_q = 0;
    res.render('app9_album_view', {data:album, artist:artist_q})
})

app.get("/album/detail/:id", (req, res) => {
    const id = req.params.id;
    const detail = album[id];
    res.render('app9_album_detail', {data:detail})
})

app.get("/album/add", (req, res) => {
    res.render('app9_album_add')
})

app.post("/album/add", (req, res) => {
    album_last_id += 1;
    const id = String(album_last_id);
    const name = String(req.body.name);
    const detail = String(req.body.detail);
    album[id] = {id:id, name:name, detail:detail};
    console.log(album);
    res.redirect("/album")
})

app.get("/album/edit/:id", (req, res) => {
    const id = req.params.id;
    const detail = album[id];
    res.render('app9_album_edit', {data:detail})
})

app.post("/album/edit/:id", (req, res) => {
    const id = req.params.id;
    album[id].id = String(req.params.id);
    album[id].name = String(req.body.name);
    album[id].detail = String(req.body.detail);
    console.log(album);
    res.redirect("/album")
})

app.get("/album/delete/:id", (req, res) => {
    const id = req.params.id;
    const detail = album[id];
    res.render('app9_album_delete', {data:detail})
})

app.post("/album/delete/:id", (req, res) => {
    const id = String(req.params.id);
    delete album[id];
    console.log(album);
    res.redirect("/album")
})

//music

app.get("/music", (req, res) => {
    let artist_q = req.query.artist;
    if(!artist_q) artist_q = 0;
    let album_q = req.query.album;
    if(!album_q) album_q = 0;
    res.render('app9_music_view', {data:music, artist:artist_q, album:album_q})
})

app.get("/music/detail/:id", (req, res) => {
    const id = req.params.id;
    const detail = music[id];
    res.render('app9_music_detail', {data:detail})
})

app.get("/music/add", (req, res) => {
    res.render('app9_music_add')
})

app.post("/music/add", (req, res) => {
    music_last_id += 1;
    const id = String(music_last_id);
    const name = String(req.body.name);
    const detail = String(req.body.detail);
    music[id] = {id:id, name:name, detail:detail};
    console.log(music);
    res.redirect("/music")
})

app.get("/music/edit/:id", (req, res) => {
    const id = req.params.id;
    const detail = music[id];
    res.render('app9_music_edit', {data:detail})
})

app.post("/music/edit/:id", (req, res) => {
    const id = req.params.id;
    music[id].id = String(req.params.id);
    music[id].name = String(req.body.name);
    music[id].detail = String(req.body.detail);
    console.log(music);
    res.redirect("/music")
})

app.get("/music/delete/:id", (req, res) => {
    const id = req.params.id;
    const detail = music[id];
    res.render('app9_music_delete', {data:detail})
})

app.post("/music/delete/:id", (req, res) => {
    const id = String(req.params.id);
    delete music[id];
    console.log(music);
    res.redirect("/music")
})



app.use( (req, res, next) => {
  res.status(404).send('ページが見つかりません');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));