v1 = IO::Buffer::PAGE_SIZE
v2 = IO::Buffer.new(v1)
v5 = v2.slice(0, 8)
v6 = v2.free()
v8 = IO::Buffer.for("ABCDEFGH")
begin
    v10 = (v5 | v8)
rescue StandardError => v12
    def b(kw: 1)
        v57 = kw
        return v57
    end
end
begin
    v14 = (v5 || v8)
rescue StandardError => v16
end
begin
    v18 = (v5 ^ v8)
rescue StandardError => v20
end
begin
    v22 = (~v5)
rescue StandardError => v24
end
begin
    return v2
rescue StandardError => v28
end
begin
    v30 = v5.or!(v8)
rescue StandardError => v32
end
begin
    v34 = v5.xor!(v8)
rescue StandardError => v36
end
