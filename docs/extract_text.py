import xml.etree.ElementTree as ET
import os

def extract_text(xml_path):
    if not os.path.exists(xml_path):
        return "Arquivo não encontrado: " + xml_path
    
    tree = ET.parse(xml_path)
    root = tree.getroot()
    
    # Namespaces
    ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
    
    text_list = []
    for t in root.findall('.//w:t', ns):
        if t.text:
            text_list.append(t.text)
    
    return " ".join(text_list)

if __name__ == "__main__":
    xml_file = "c:/Users/monte/OneDrive/Documentos/GitHub/milkahakemagico/docs/temp_blueprint/word/document.xml"
    content = extract_text(xml_file)
    with open("c:/Users/monte/OneDrive/Documentos/GitHub/milkahakemagico/docs/blueprint_content.txt", "w", encoding="utf-8") as f:
        f.write(content)
    print("Sucesso: Texto extraído para blueprint_content.txt")
