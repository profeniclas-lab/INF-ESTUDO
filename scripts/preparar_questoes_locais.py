#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Conversor LOCAL de PDFs fornecidos pelo usuário para texto dentro do INF-ESTUDO.
Não inclui os textos de provas nos arquivos distribuídos; lê somente os PDFs
selecionados pelo próprio usuário e grava o JS gerado no computador dele.
"""
from __future__ import annotations
import argparse
import collections
import json
import re
import sys
from pathlib import Path
try:
    import fitz
except ImportError:
    sys.exit('Instale PyMuPDF: py -m pip install pymupdf')

ROOT=Path(__file__).resolve().parent.parent
MANIFEST=ROOT/'docs'/'referencias_33.json'
OUTPUT=ROOT/'js'/'data'/'informatica'/'fase-f-lote1-textos-locais.js'

TYPE={
 'vunesp':'vunesp', 'instituto-consulplan':'consulplan',
 'fundatec':'ipam', 'fumarc':'fumarc', 'if-pi':'ifpi'
}
CONFIG={
 'vunesp':{'pattern':r'(?m)^\s*(\d{1,2})\.\s+', 'two':True, 'options':r'(?m)^\s*\(([A-E])\)\s*'},
 'consulplan':{'pattern':r'(?m)^\s*Questão\s+(\d{1,2})\s*', 'two':False, 'options':r'(?m)^\s*([A-E])\)\s*'},
 'ipam':{'pattern':r'(?m)^\s*QUESTÃO\s+(\d{1,2})\s*[–-]\s*', 'two':False, 'options':r'(?m)^\s*([A-E])\)\s*'},
 'fumarc':{'pattern':r'(?m)^\s*QUESTÃO\s+(\d{1,2})\s*', 'two':False, 'options':r'(?m)^\s*\(([A-E])\)\s*'},
 'ifpi':{'pattern':r'(?m)^\s*(\d{1,2})\.\s+', 'two':True, 'options':r'(?m)^\s*([a-e])\)\s*'},
}

# Informações tabulares não verbais presentes no caderno, extraídas a partir das
# células da própria prova. Servem para não perder dados de imagem/tabela.
TABLES={
 ('vunesp',28):'''\nDADOS DA PLANILHA (intervalo A1:C3):\n       A    B    C\nLinha 1: 20   1    2\nLinha 2: 15   4    3\nLinha 3:  7   3   20\n''',
 ('vunesp',29):'''\nDADOS DA PLANILHA (A1:B6):\nConselheiro | Data\nCarlos | 03/05/2026\nBruna | 02/04/2026\nTiago | 09/10/2026\nCleiton | 15/06/2026\nBeatriz | 12/12/2026\n'''
}

def locate(name:str)->str:
    for prefix,kind in TYPE.items():
        if name.startswith(prefix):return kind
    raise ValueError('Tipo de prova não identificado: '+name)

def clean(text:str)->str:
    text=text.replace('\u00ad','').replace('\ufeff','').replace('\u200b','')
    text=re.sub(r'(?<=\w)-\s*\n\s*(?=[a-záéíóúãõâêôç])','',text)
    text=re.sub(r'[ \t\u00a0]+',' ',text)
    text=re.sub(r'\n[ \t]+','\n',text)
    text=re.sub(r'\n{3,}','\n\n',text)
    return text.strip()

def page_text(page, two:bool)->str:
    rect=page.rect
    if two:
        mid=rect.width/2
        a=page.get_text('text',clip=fitz.Rect(0,0,mid,min(rect.height-42,800)),sort=True)
        b=page.get_text('text',clip=fitz.Rect(mid,0,rect.width,min(rect.height-42,800)),sort=True)
        return a+'\n'+b
    return page.get_text('text',clip=fitz.Rect(0,0,rect.width,rect.height if rect.width<450 else min(rect.height-42,800)),sort=True)

def chunks(file:Path,kind:str):
    conf=CONFIG[kind]
    doc=fitz.open(file)
    body=[]
    for p in doc:
        content=page_text(p,conf['two'])
        if kind=='fumarc': content=re.sub(r'^\s*\d{1,2}\s*\n','',content)
        body.append(content)
    text='\n'.join(body)
    hits=list(re.finditer(conf['pattern'],text,re.I if kind in ('fumarc','consulplan','ipam') else 0))
    parsed={}
    for i,m in enumerate(hits):
        num=int(m.group(1))
        end=hits[i+1].start() if i+1<len(hits) else len(text)
        raw=text[m.end():end]
        if num not in parsed or len(raw)>len(parsed[num]):parsed[num]=raw
    return parsed

def parse_question(raw:str,kind:str,num:int):
    # Some papers include a section header before the first question; trim footer.
    pat=re.compile(CONFIG[kind]['options'],re.I)
    matches=list(pat.finditer(raw))
    # Look for a full ascending A-D/A-E sequence; avoid A)-style fragments inside other options.
    groups=[]
    for j,m in enumerate(matches):
        if m.group(1).upper()!='A':continue
        got=[m];expected='B';k=j+1
        while k<len(matches) and matches[k].group(1).upper()==expected:
            got.append(matches[k]);expected=chr(ord(expected)+1);k+=1
            if len(got)>=5:break
        if len(got) in (4,5):groups.append(got)
    if not groups:
        raise ValueError('Alternativas A-D/A-E não localizadas na questão '+str(num))
    group=max(groups,key=lambda x:len(x))
    head=raw[:group[0].start()]
    opts=[]
    for i,m in enumerate(group):
        end=group[i+1].start() if i+1<len(group) else len(raw)
        val=raw[m.end():end]
        opts.append(clean(val))
    stem=clean(head)
    if ('vunesp',num) in TABLES and kind=='vunesp':
        # O texto tabular extraído por blocos pode sair transposto.
        # Preservar o comando textual e reconstruir os valores das células.
        if num==28:
            prefix=stem.split('\nA B C',1)[0]
            suffix=stem[stem.find('Assinale a alternativa'):] if 'Assinale a alternativa' in stem else ''
        else:
            prefix=stem.split('\nA B',1)[0]
            suffix=stem[stem.find('O usuário selecionou'):] if 'O usuário selecionou' in stem else ''
        if suffix and prefix: stem=prefix+'\n'+TABLES[(kind,num)]+'\n'+suffix
        else:stem+='\n'+TABLES[(kind,num)]
    # Remove links e rodapés que não pertencem a nenhuma alternativa.
    if opts:opts[-1]=re.split(r'(?m)^\s*(?:Confidencial até|AGENTE ADMINISTRATIVO|Concurso Público para provimento|MATEMÁTICA|PROVA DE LEGISLAÇÃO|Legislação)',opts[-1])[0].strip()
    return stem,opts

def validate(id_:str,stem:str,opts:list[str],letter:str):
    issues=[]
    if len(stem)<45:issues.append('enunciado curto')
    if len(opts) not in (4,5):issues.append('quantidade de alternativas inesperada')
    if any(len(o)<1 for o in opts):issues.append('alternativa vazia')
    if len(set(opts))!=len(opts):issues.append('alternativas duplicadas')
    if not letter or ord(letter)-65>=len(opts):issues.append('gabarito fora das alternativas')
    if re.search(r'(?m)^(?:\d{1,2}\.\s|QUESTÃO\s+\d+|Questão\s+\d+)',stem):issues.append('possível outra questão misturada no enunciado')
    if re.search(r'(?m)^(?:\d{1,2}\.\s|QUESTÃO\s+\d+|Questão\s+\d+)',opts[-1]):issues.append('possível outra questão misturada na última alternativa')
    if any(re.search(r'(?m)^\s*[A-Ea-e]\)\s',o) for o in opts):issues.append('possível mistura de alternativas')
    return issues

def main():
    a=argparse.ArgumentParser(description='Converte PDFs locais das cinco provas em enunciados e alternativas JS para INF-ESTUDO')
    a.add_argument('--pasta-pdfs',type=Path,default=ROOT/'provas-originais')
    a.add_argument('--saida',type=Path,default=OUTPUT)
    a.add_argument('--permitir-pendentes',action='store_true',help='Permite gravar itens que requerem revisão manual')
    args=a.parse_args()
    references=json.loads(MANIFEST.read_text(encoding='utf-8'))
    groups=collections.defaultdict(list)
    for q in references:groups[q['fonte']['documentoProva']].append(q)
    result={};warnings=[];err=[]
    for name,recs in groups.items():
        path=args.pasta_pdfs/name
        if not path.exists() and '(1).pdf' in name: path=args.pasta_pdfs/name.replace('(1).pdf','.pdf')
        if not path.exists():err.append('PDF ausente: '+str(path));continue
        kind=locate(name)
        page_chunks=chunks(path,kind)
        for q in recs:
            id_=q['id'];num=int(q['fonte']['numeroQuestao']);letter=q['gabarito']['letra'].upper()
            if num not in page_chunks:
                err.append(id_+': número original não encontrado no PDF');continue
            try:stem,options=parse_question(page_chunks[num],kind,num)
            except Exception as e:err.append(id_+': '+str(e));continue
            issues=validate(id_,stem,options,letter)
            if issues:warnings.append(f'{id_}: {"; ".join(issues)}')
            result[id_]={'stem':stem,'options':options,'type':'classica','extraidoDe':name,'numeroOriginal':num,'auditadoTextualmente':not issues}
    print('Questões identificadas:',len(result),'de',len(references))
    if err:print('\nERROS:\n'+'\n'.join(err))
    if warnings:print('\nVERIFICAR MANUALMENTE:\n'+'\n'.join(warnings))
    if err or (warnings and not args.permitir_pendentes):
        print('\nSaída NÃO criada. Corrija divergências ou use --permitir-pendentes somente após conferência.')
        return 1
    # Compatível com módulo estático no navegador; não interfere no progresso salvo.
    args.saida.parent.mkdir(parents=True,exist_ok=True)
    payload=json.dumps(result,ensure_ascii=False,indent=2)
    args.saida.write_text('/** Gerado LOCALMENTE a partir dos PDFs fornecidos pelo usuário. */\nexport const REAL_TEXTS = Object.freeze('+payload+');\n',encoding='utf-8')
    print('Arquivo JS criado:',args.saida)
    return 0

if __name__=='__main__':sys.exit(main())
