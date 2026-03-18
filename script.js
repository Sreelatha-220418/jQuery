$(document).ready(function(){
    $("#selectBtn").click(function(){
        $("p").css("color",blue);
        $("#para1").css("background","yellow");
        $(".para").css("font-weight",bold);
        $("p,span").css("border","1px solid red");
        $("div span").css("color","green");
        $("p:first").css("font-size","20px");
        $("p:last").css("font-style",italic);
        $("p:eq(1").css("color","orange");
        $("p:even").css("background","#ddd");
        $("p:odd").css("background","#bbb");
        $("[id]").css("border","2px solid black");

    });
});
