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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
v19 = nil
v48 = nil
v36 = nil
v58 = (1..4)
if __js_true(v58.itself)
end
v1 = (-0.0)
v3 = "hello #{v1} x#{"a"}"
puts(v3)
v4 = nil
if __js_true(v4)
    while __js_try(:<, (v19 = ((v36 = 6) == (v48 = 3))), v36)
        break
        v44 = (v19 == false)
        v44 = (v44 + 1 rescue __num(v44) + 1)
        v39 = 0
        while true
            nxt_35 = true
            break
            v15 = nil
            v49 = __js_try(:>, (-Float::INFINITY), "b")
            v8 = [v15, v49]
            v11 = [3]
            v12 = { v4 => v8, "b" => v11 }
            for v14, v15 in __pairs(v12)
                puts(v48, v4)
                v24 = nil
            end
            break unless __js_true("a")
            v39 = (v39 - 1 rescue __num(v39) - 1)
            if v49
                v55 = 0
                for v17 in __values(v55)
                    if __php_true(v24)
                        nxt_40 = true
                        break
                    end
                    v17 = (v17 + 1 rescue __php_op(:+, v17, 1))
                end
                if nxt_40
                    nxt_40 = false
                    next
                end
                brk_35 = true
                break
            end
        end
        if brk_35
            brk_35 = false
            break
        end
        if nxt_35
            nxt_35 = false
            next
        end
        v25 = 0
        v25 = (v25 + 1 rescue __num(v25) + 1)
    end
end
