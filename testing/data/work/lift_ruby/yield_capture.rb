v1 = 10
Object.define_method(:apply) do |&blk_2|
    v3 = blk_2.call(v1)
    return v3
end
v10 = apply() do |v6|
    v8 = (v6 * 3)
    next v8
end
puts(v10)
