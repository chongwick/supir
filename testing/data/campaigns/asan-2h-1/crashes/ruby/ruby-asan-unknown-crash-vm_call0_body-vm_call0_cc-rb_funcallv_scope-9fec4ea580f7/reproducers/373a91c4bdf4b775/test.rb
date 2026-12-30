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
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
class C1
    def m()
        return 1
    end
end
class C2
    def m()
        return 2
    end
end
class C1_107
    def m()
        return 1
    end
end
class C2_108
    def m()
        return 2
    end
end
v1 = Object.new()
seq_scope ||= binding
seq_scope.local_variable_set(:o, v1)
v2 = __opaque(seq_scope, "def o.foo = :from_main")
v1 = seq_scope.local_variable_get(:o)
v3 = v1.singleton_class()
v4 = :"@iv"
v6 = v3.instance_variable_set(v4, "sender")
v7 = v1.singleton_class()
v17 = Ractor.new() do
    v31 = C1.new()
    v32 = C2.new()
    v33 = ("A" * 65536)
    v130 = 0
    while (v33 < 6000000)
        v130 += 1
        v133 = (v130 > 1000)
        if v133
            break
        end
        v38 = (v33 % 2)
        v40 = __ushr(v38, 0)
        v41 = (v40 ? v31 : v32)
        v33 = (v33 + 1)
        v101 = Ractor.new() do
            v115 = C1_107.new()
            v116 = C2_108.new()
            v117 = 0
            while (v117 < 6000000)
                v122 = (v117 % 2)
                v124 = __ushr(v122, 0)
                v125 = (v124 ? v115 : v116)
                v117 = (v117 + 1)
            end
            v93 = Ractor.receive()
            v94 = v93.class()
            v95 = v93.singleton_methods()
            v96 = v93.singleton_class()
            v97 = Ractor.receive()
            v98 = v96.equal?(v97)
            v99 = [v94, v95, v98]
            next v99
        end
        v128 = []
        v129 = v128.freeze()
        v103 = v101.send(v129, move: true)
    end
    v9 = Ractor.receive()
    v10 = v9.class()
    v11 = v9.singleton_methods()
    v12 = v9.singleton_class()
    v13 = Ractor.receive()
    v14 = v12.equal?(v13)
    v15 = [v10, v11, v14]
    next v15
end
v47 = []
v48 = v47.freeze()
v19 = v17.send(v48, move: true)
v20 = v17.send(v7)
v21 = v17.value()
v22 = v21.inspect()
