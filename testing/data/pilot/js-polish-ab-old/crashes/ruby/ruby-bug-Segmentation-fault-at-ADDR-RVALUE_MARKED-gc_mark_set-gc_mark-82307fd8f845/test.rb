def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v2 = IO::Buffer.new(8)
v5 = v2.slice(0, 4)
v6 = Object.new()
v7 = :to_str
v13 = v6.define_singleton_method(v7) do
    v10 = v5.resize(0)
    next 4
end
v24 = v2.locked() do
    v61 = ->() do
        v62 = :foo
        v64 = (v6[v62] = 1)
        return v64
    end
    begin
        v18 = v5.get_string(0, 4, v6)
    rescue StandardError => v20
        v40 = 0.01
        v41 = {}
        v52 = (v40 * v20)
        v51 = __ushr("%020d", v20)
        v53 = (v41[v51] = v52)
    end
    v21 = :locked?
    v22 = assert_predicate(v2, v21)
    next v22
end
