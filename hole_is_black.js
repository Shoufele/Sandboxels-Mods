{\rtf1\ansi\ansicpg1252\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 elements.hole_is_black = \{\
    color: "#000000",\
    behavior: behaviors.WALL,\
    category: "special",\
    state: "solid",\
    tick: function(pixel) \{\
        for (let dx = -6; dx <= 6; dx++) \{\
            for (let dy = -6; dy <= 6; dy++) \{\
                let x = pixel.x + dx;\
                let y = pixel.y + dy;\
\
                if (!isEmpty(x, y, true)) \{\
                    let t = pixelMap[x][y];\
\
                    if (t && t !== pixel) \{\
                        tryMove(t, pixel.x, pixel.y);\
\
                        if (Math.abs(dx) <= 1 && Math.abs(dy) <= 1) \{\
                            deletePixel(t.x, t.y);\
                        \}\
                    \}\
                \}\
            \}\
        \}\
    \}\
\};}