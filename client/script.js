const socket = io();

const quill = new Quill("#editor", {
  theme: "snow"
});

quill.disable();
quill.setText("Loading...");

const documentId = new URLSearchParams(window.location.search).get("doc");
document.getElementById("doc-id").innerText = "ID: " + documentId;

function copyLink() {
  navigator.clipboard.writeText(window.location.href);
  alert("Link Copied!");
}
socket.emit("join-document", documentId);

socket.on("load-document", document => {
  quill.setContents(document);
  quill.enable();
});

quill.on("text-change", (delta, oldDelta, source) => {
  if (source !== "user") return;
  socket.emit("send-changes", delta);
});

socket.on("receive-changes", delta => {
  quill.updateContents(delta);
});

setInterval(() => {
  socket.emit("save-document", quill.getContents());
}, 2000);