def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def hot_58(v59 = nil, v60 = nil, *)
    return 1
end
def hot_88(v89 = nil, v90 = nil, *)
    v91 = (v89 + v90 rescue __js_op(:+, v89, v90))
    return v91
end
v1 = 0
return
v10 = 0
v15 = 0
puts(v10, v15)
v2 = 0
while true
    puts("done")
    v57 = nil
    v25 = (v10 != v57)
    if v25
        break
        while __js_try(:<, v10, StandardError.new("boom"))
            next
            v10 = (v10 + 1 rescue __num(v10) + 1)
            while (v15 < 4 rescue __js_op(:<, v15, 4))
                v100 = hot_88(1, Float::NAN)
                if __js_true(v100)
                    nxt_11 = true
                    break
                end
                v15 = (v15 + 1 rescue __num(v15) + 1)
            end
            if nxt_11
                nxt_11 = false
                next
            end
            v10 = (v10 + 1 rescue __num(v10) + 1)
        end
    end
    v5 = (v2 < 10 rescue __js_op(:<, v2, 10))
    break unless v5
    def run_112(*)
        v114 = 2
        return v114
        def run_82(*)
            v84 = Float::EPSILON
            return v84
        end
    end
    v84 = Float::EPSILON
    v43 = v84.each() do |v36|
        v109 = Math
        v38 = (v36 ^ v109)
        if v38
            next 0
        end
        v66 = hot_58(1, v25)
        puts(v66)
        v71 = nil
        v31 = 0
        v31 = (v31 * v71)
    end
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = __copy(v1)
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(v1, v7)
