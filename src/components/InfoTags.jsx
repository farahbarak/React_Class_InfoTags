import React from "react";
function InfoTag({label,value}){

    return (
<div className="info">
    <strong>{label}:</strong> {value}
</div>
);
}
export default InfoTag
