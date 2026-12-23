def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __coalesce(left, right)
    left.nil? ? right : left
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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v1 = 0
v10 = 0
puts(v10, Float::MAX)
v30 = nil
v2 = 0
v5 = (v2 < 10 rescue __js_op(:<, v2, 10))
v7 = v1
v46 = 0
v25 = (v46 > false rescue __js_op(:>, v46, false))
puts(v5, (-7), v7, 2, (-0.0), Float::INFINITY, v25, Float::MAX, "caf\u{e9} \u{2603}", "\x00\xFF".b, true, false, nil)
v69 = nil
v13 = (v10 < 6 rescue __js_op(:<, v10, 6))
v44 = (v13 + v69 rescue __js_op(:+, v13, v69))
puts(v1, v44)
v36 = nil
v38 = (v36 == 2)
if v38
    while true
        break
        v89 = nil
        v83 = [1, v89]
        v86 = [3]
        v87 = { 2 => v83, (-Float::INFINITY) => v86 }
        for v89 in __values(v87)
            v90 = nil
            for v92 in __values(v90)
                v15 = 0
                v28 = v15
                v15 = (v15 + 1 rescue __num(v15) + 1)
                v94 = (v92 == v28)
                if v94
                    nxt_88 = true
                    break
                    while (v1 < v1 rescue __js_op(:<, v1, v1))
                        v20 = __coalesce(6, 2)
                        if __js_true(v20)
                            nxt_91 = true
                            break
                            while true
                                while true
                                    redo
                                    break unless __php_true("")
                                    while true
                                    v51 = (v46 % 1 rescue __js_op(:%, v46, 1))
                                    if __js_true(v51)
                                        break
                                    end
                                    v35 = proc do |v36|
                                        v31 = 0
                                        v31 = (v31 + v36)
                                    end
                                    if v25
                                        brk_3 = true
                                        break
                                    end
                                    break
                                    end
                                    break if brk_3
                                    (v46 = (v46 - 1 rescue __num(v46) - 1))
                                end
                                if brk_3
                                    brk_3 = false
                                    break
                                end
                                break unless v5
                                v1 = __js_try(:+, v1, "\x00\xFF".b)
                                v2 = (v2 + 1 rescue __num(v2) + 1)
                            end
                        end
                        return
                    end
                    if nxt_91
                        nxt_91 = false
                        next
                    end
                    redo
                end
                v92 = __php_try(:&, [], 1)
            end
            if nxt_88
                nxt_88 = false
                next
            end
            puts(v30, v83)
        end
        break unless v13
        v73 = (-9223372036854775808)
        v73 = (v73 + 1 rescue __num(v73) + 1)
        v15 = 0
        v10 = (v10 + 1 rescue __num(v10) + 1)
        redo
    end
end
