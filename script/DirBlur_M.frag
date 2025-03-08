#version 460 core

in vec2 TexCoord;

layout(location = 0) out vec4 FragColor;

uniform sampler2D texture0;
uniform int quality;
uniform vec2 resolution;
uniform float dx;
uniform float dy;
uniform int ignore_out;

void main() {
    vec2 uv1 = (TexCoord * resolution);
    vec2 uv2 = uv1;
    vec4 color = texture(texture0, TexCoord);
    color.rgb *= color.a;

    int cnt = 1;

    for(int i = 1; i <= quality; i++){
        uv1 += vec2(dx, dy);
        if (0 < uv1.x && uv1.x < resolution.x && 0 < uv1.y && uv1.y < resolution.y) {
            vec4 c = texture(texture0, uv1 / resolution);
            c.rgb *= c.a;
            color += c;
            cnt++;
        } else if (ignore_out == 0) {
            cnt++;
        }

        uv2 -= vec2(dx, dy);
        if (0 < uv2.x && uv2.x < resolution.x && 0 < uv2.y && uv2.y < resolution.y) {
            vec4 c = texture(texture0, uv2 / resolution);
            c.rgb *= c.a;
            color += c;
            cnt++;
        } else if (ignore_out == 0) {
            cnt++;
        }

    }

    color.rgb /= color.a;
    color.a /= cnt;
    FragColor = color;
}
