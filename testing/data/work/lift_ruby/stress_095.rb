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
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
v7 = nil
v29 = nil
v1 = true
v10 = 0
while true
    while true
        v25 = (v10 > 3 rescue __js_op(:>, v10, 3))
        if v25
            brk_11 = true
            break
        end
        v66 = nil
        v66 = (v66 + false rescue __php_op(:+, v66, false))
        v46 = ->(*) do
            v47 = __copy("b")
            v47 = (__php_true(v47) && __php_true(v29))
            v45 = __copy(v47)
            return v47
        end
        v34 = (v66..v46)
        break unless __js_true(v34.itself)
        v64 = nil
        v43 = v34.each(&v64)
        v1 = (1 + v43 rescue __js_op(:+, 1, v43))
        v35 = proc do |v36|
            v38 = (v36 == 2)
            if v38
                next ""
            end
            v31 = (v7 + v36)
        end
        v7 = v1
        v37 = 2
        v37 = (v37 + 1 rescue __num(v37) + 1)
    end
    if brk_11
        brk_11 = false
        break
    end
    v57 = [1, 2]
    break unless __js_true(v57)
    v63 = nil
    v63 += 1
    v15 = 0
    while (v66 == 2)
        if __js_true(4)
            v46 = ->(*) do
                v47 = __copy("b")
                v47 = (__php_true(v47) && __php_true(v29))
                v45 = __copy(v47)
                return v47
            end
            nxt_11 = true
            break
        end
        v15 = (v15 - 1 rescue __num(v15) - 1)
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v2 = 0
    v5 = (v2 < 10 rescue __php_op(:<, v2, 10))
    v29 = v5
    v5 = (v5 + 1 rescue __num(v5) + 1)
    for v66 in __values(v64)
        if __php_true(1)
            nxt_11 = true
            break
        end
        v66 = (v66 + false rescue __php_op(:+, v66, false))
    end
    if nxt_11
        nxt_11 = false
        next
    end
end
v34 = (v66..v46)
v43 = v34.each(&v64)
puts(v43, v15)
v2 = 0
v47 = __copy("b")
v47 = (__php_true(v47) && __php_true(v29))
v45 = __copy(v47)
puts(v45, v7)
