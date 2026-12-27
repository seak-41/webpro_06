"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended:true }));

const clear = {
    "artist":{ "0":{ id:"0", name:"未設定", detail:"" } },
    "album":{ "0":{ id:"0", name:"未設定", artistid:"0", detail:"" } },
    "music":{}
}

let artist = {
        "0":{ id:"0", name:"未設定", detail:"" },
        "1":{ id:"1", name:"サカナクション", detail:"文学性の高い歌詞とEDMやロックを融合させたサウンド、そして最先端の演出によるライブパフォーマンスで人気を誇る日本の5人組ロックバンド。" },
        "2":{ id:"2", name:"相対性理論", detail:"脱力感のあるボーカルと中毒性の高い詞曲・実験的サウンドが光る日本のポップ／オルタナティヴ・ロックバンド。" }
};
let album = {
        "0":{ id:"0", name:"未設定", artistid:"0", detail:"" },
        "1":{ id:"1", name:"GO TO THE FUTURE", artistid:"1", detail:"2007年5月9日にリリースされたサカナクションのファーストアルバム。" },
        "2":{ id:"2", name:"シフォン主義", artistid:"2", detail:"2007年6月15日に自主制作盤として発表された相対性理論のファーストアルバム。" }
};
let music = {
        "1":{ id:"1", name:"三日月サンセット", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の1曲目。" },
        "2":{ id:"2", name:"インナーワールド", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の2曲目。" },
        "3":{ id:"3", name:"あめふら", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の3曲目。" },
        "4":{ id:"4", name:"GO TO THE FUTURE", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の4曲目。" },
        "5":{ id:"5", name:"フクロウ", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の5曲目。" },
        "6":{ id:"6", name:"開花", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の6曲目。" },
        "7":{ id:"7", name:"白波トップウォーター", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の7曲目。" },
        "8":{ id:"8", name:"夜の東側", artistid:"1", albumid:"1", detail:"アルバム「GO TO THE FUTURE」の8曲目。" },
        "9":{ id:"9", name:"スマトラ警備隊", artistid:"2", albumid:"2", detail:"アルバム「シフォン主義」の1曲目。" },
        "10":{ id:"10", name:"LOVEずっきゅん", artistid:"2", albumid:"2", detail:"アルバム「シフォン主義」の2曲目。" },
        "11":{ id:"11", name:"夏の黄金比", artistid:"2", albumid:"2", detail:"アルバム「シフォン主義」の3曲目。" },
        "12":{ id:"12", name:"おはようオーパーツ", artistid:"2", albumid:"2", detail:"アルバム「シフォン主義」の4曲目。" },
        "13":{ id:"13", name:"元素紀行", artistid:"2", albumid:"2", detail:"アルバム「シフォン主義」の5曲目。" }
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
    artist = clear.artist;
    album = clear.album;
    music = clear.music;
    artist_last_id = 0;
    album_last_id = 0;
    music_last_id = 0;
    res.redirect("/")
})

//artist

app.get("/artist", (req, res) => {
    res.render('app9_artist_view', {data:artist})
})

app.get("/artist/detail/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = artist[current_id];
    if (current_data) {res.render('app9_artist_detail', {data:current_data})}
    else {res.status(400).send('存在しないIDです');}
})

app.get("/artist/add", (req, res) => {
    res.render('app9_artist_add')
})

app.post("/artist/add", (req, res) => {
    artist_last_id += 1;
    const added_id = String(artist_last_id);
    const added_name = String(req.body.name);
    const added_detail = String(req.body.detail);
    artist[added_id] = {id:added_id, name:added_name, detail:added_detail};
    res.redirect(`/artist/detail/${added_id}`)
})

app.get("/artist/edit/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = artist[current_id];
    if (current_data) {res.render('app9_artist_edit', {data:current_data})}
    else {res.status(400).send('存在しないIDです');}
})

app.post("/artist/edit/0", (req, res) => {
    res.status(400).send('このデータは編集できません');
})

app.post("/artist/edit/:id", (req, res) => {
    const edited_id = String(req.params.id);
    const edited_name = String(req.body.name);
    const edited_detail = String(req.body.detail);
    artist[edited_id] = {id:edited_id, name:edited_name, detail:edited_detail};
    res.redirect(`/artist/detail/${edited_id}`)
})

app.get("/artist/delete/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = artist[current_id];
    if (current_data) {res.render('app9_artist_delete', {data:current_data})}
    else {res.status(400).send('存在しないIDです');}
})

app.post("/artist/delete/0", (req, res) => {
    res.status(400).send('このデータは削除できません');
})

app.post("/artist/delete/:id", (req, res) => {
    const deleted_id = String(req.params.id);
    delete artist[deleted_id];
    //artist以外のオブジェクトからも削除（未設定化）する
    for (let row of Object.values(album)) {
        if (row.artistid == deleted_id) {
            album[row.id].artistid = 0;
        }
    }
    for (let row of Object.values(music)) {
        if (row.artistid == deleted_id) {
            music[row.id].artistid = 0;
        }
    }
    res.redirect("/artist")
})

//album

app.get("/album", (req, res) => {
    let artistid_query = req.query.artistid; //artistクエリを受け取る
    if(!artistid_query) artistid_query = "all"; //artistクエリがない場合allとする
    res.render('app9_album_view', {data:album, artistid:artistid_query})
})

app.get("/album/detail/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = album[current_id];
    //artistnameの取得
    let current_artistname = "";
    for (let row of Object.values(artist)) {
        if (row.id == album[current_id].artistid) {
            current_artistname = row.name
        }
    }
    if (current_data) {res.render('app9_album_detail', {data:current_data, artistname:current_artistname})} //アーティストの閲覧用にartistnameを渡す
    else {res.status(400).send('存在しないIDです');}
})

app.get("/album/add", (req, res) => {
    res.render('app9_album_add', {artist:artist}) //アーティストの編集用にartistを渡す
})

app.post("/album/add", (req, res) => {
    album_last_id += 1;
    const added_id = String(album_last_id);
    const added_name = String(req.body.name);
    const added_artistid = String(req.body.artistid); //アーティストの編集反映
    const added_detail = String(req.body.detail);
    album[added_id] = {id:added_id, name:added_name, artistid:added_artistid, detail:added_detail}; //アーティストの編集反映
    res.redirect(`/album/detail/${added_id}`)
})

app.get("/album/edit/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = album[current_id];
    if (current_data) {res.render('app9_album_edit', {data:current_data, artist:artist})} //アーティストの編集用にartistを渡す
    else {res.status(400).send('存在しないIDです');}
})

app.post("/album/edit/0", (req, res) => {
    res.status(400).send('このデータは編集できません');
})

app.post("/album/edit/:id", (req, res) => {
    const edited_id = String(req.params.id);
    const edited_name = String(req.body.name);
    const edited_artistid = String(req.body.artistid); //アーティストの編集反映
    const edited_detail = String(req.body.detail);
    album[edited_id] = {id:edited_id, name:edited_name, artistid:edited_artistid, detail:edited_detail}; //アーティストの編集反映
    res.redirect(`/album/detail/${edited_id}`)
})

app.get("/album/delete/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = album[current_id];
    if (current_data) {res.render('app9_album_delete', {data:current_data})}
    else {res.status(400).send('存在しないIDです');}
})

app.post("/album/delete/0", (req, res) => {
    res.status(400).send('このデータは削除できません');
})

app.post("/album/delete/:id", (req, res) => {
    const deleted_id = String(req.params.id);
    delete album[deleted_id];
    //album以外のオブジェクトからも削除（未設定化）する
    for (let row of Object.values(music)) {
        if (row.albumid == deleted_id) {
            music[row.id].albumid = 0;
        }
    }
    console.log(album);
    res.redirect("/album")
})

//music

app.get("/music", (req, res) => {
    let artistid_query = req.query.artistid; //artistクエリを受け取る
    if(!artistid_query) artistid_query = "all"; //artistクエリがない場合allとする
    let albumid_query = req.query.albumid; //albumクエリを受け取る
    if(!albumid_query) albumid_query = "all"; //albumクエリがない場合allとする
    res.render('app9_music_view', {data:music, artistid:artistid_query, albumid:albumid_query})
})

app.get("/music/detail/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = music[current_id];
    //artistnameの取得
    let current_artistname = "";
    for (let row of Object.values(artist)) {
        if (row.id == music[current_id].artistid) {
            current_artistname = row.name
        }
    }
    //albumnameの取得
    let current_albumname = "";
    for (let row of Object.values(album)) {
        if (row.id == music[current_id].albumid) {
            current_albumname = row.name
        }
    }
    if (current_data) {res.render('app9_music_detail', {data:current_data, artistname:current_artistname, albumname:current_albumname})}
    else {res.status(400).send('存在しないIDです');}
})

app.get("/music/add", (req, res) => {
    res.render('app9_music_add', {artist:artist, album:album}) //アーティストの編集用にartist，アルバムの編集用にalbumを渡す
})

app.post("/music/add", (req, res) => {
    music_last_id += 1;
    const added_id = String(music_last_id);
    const added_name = String(req.body.name);
    const added_artistid = String(req.body.artistid);
    const added_albumid = String(req.body.albumid);
    const added_detail = String(req.body.detail);
    music[added_id] = {id:added_id, name:added_name, artistid:added_artistid, albumid:added_albumid, detail:added_detail};
    res.redirect(`/music/detail/${added_id}`)
})

app.get("/music/edit/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = music[current_id];
    if (current_data)  {res.render('app9_music_edit', {data:current_data, artist:artist, album:album})} //アーティストの編集用にartist，アルバムの編集用にalbumを渡す
    else {res.status(400).send('存在しないIDです');}
})

app.post("/music/edit/:id", (req, res) => {
    const edited_id = String(req.params.id);
    const edited_name = String(req.body.name);
    const edited_artistid = String(req.body.artistid);
    const edited_albumid = String(req.body.albumid);
    const edited_detail = String(req.body.detail);
    music[edited_id] = {id:edited_id, name:edited_name, artistid:edited_artistid, albumid:edited_albumid, detail:edited_detail};
    res.redirect(`/music/detail/${edited_id}`)
})

app.get("/music/delete/:id", (req, res) => {
    const current_id = req.params.id;
    const current_data = music[current_id];
    if (current_data) {res.render('app9_music_delete', {data:current_data})}
    else {res.status(400).send('存在しないIDです');}
})

app.post("/music/delete/:id", (req, res) => {
    const deleted_id = String(req.params.id);
    delete music[deleted_id];
    console.log(music);
    res.redirect("/music")
})



app.use( (req, res, next) => {
  res.status(404).send('ページが見つかりません');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));