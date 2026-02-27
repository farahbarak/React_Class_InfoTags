import InfoTag  from "./InfoTags";
function Body({label,value}){

    return (
<div className="info">
    <strong>{label}:</strong> {value}
</div>
);
}
export default Body
