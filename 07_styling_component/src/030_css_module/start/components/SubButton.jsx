import "./SubButton.css";

const SubButton = () => {
    // 同じクラス名を使っていたら上書きされる危険性があるので推奨されない
    return <button className="btn">サブボタン</button>
}
export default SubButton;