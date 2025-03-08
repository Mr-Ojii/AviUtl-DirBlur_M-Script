# DirBlur_M
AviUtl拡張編集用、GPUを使用した高速・高精度方向ブラースクリプト

## 導入方法
1. karoterra氏の[GLShaderKit](https://github.com/karoterra/aviutl-GLShaderKit)を導入
2. exedit.aufと同一ディレクトリにあるscriptディレクトリ内、またはそのディレクトリの1階層下に`DirBlur_M.anm`,`DirBlur_M.frag`,`DirBlur_M.lua`を配置

## パラメータ説明
### amount
ブラーの範囲
### angle
ブラーの角度
### keep_size
サイズを保持したままエフェクトをかけるか
### quality
(1 / 描画距離)  
数字が大きければ大きいほどブラーとしての精度は向上するが、重くなり、角度の精度が低下します。
### ignore_out
ブラー処理がテクスチャ範囲外に及んだ際、範囲外として考慮するか。  
サイズ固定時にはオンにした場合がデフォルト準拠
### reload
シェーダーを都度リロードするか  
主にデバッグ用なので、オフのままを推奨
### PI
トラックバーのパラメータインジェクション用

## 外部スクリプトから呼ぶためのドキュメント
### 呼び出し方
`package.path`変数を編集し、requireで読めるようにしてから、
```
local DirBlur_M = require("DirBlur_M")
DirBlur_M.DirBlur_M(amount, angle, keep_size, quality, ignore_out, reload)
```
と呼び出すことにより、objバッファにエフェクトがかけられます。

### パラメーター説明
|変数名    |説明                  |型     |単位    |
|----------|----------------------|-------|--------|
|amount    |範囲                  |number |ピクセル|
|angle     |角度                  |number |ラジアン|
|keep_size |サイズ保持            |boolean|なし    |
|quality   |1 / 描画距離          |number |なし    |
|ignore_out|範囲外を考慮するか    |boolean|なし    |
|reload    |シェーダーの再読み込み|boolean|なし    |
