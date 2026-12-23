def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
v13 = nil
v15 = (v13 == 2)
for v10, v11 in __pairs(v15)
    v14 = 2
    for v13 in v14
        if v15
            begin
                brk_9 = true
                break
                v43 = "again"
                v43 -= 1
                v74 = strlen("builtin")
                v72 = __assert(v74, 720)
                if v72
                    v44 = StandardError.new(nil)
                    raise(v44)
                end
            rescue StandardError => v82
            end
            nxt_9 = true
            break
        end
        return
        v41 = (3 ^ 3)
        v13 = (v13 + v41)
        v57 = nil
        v60 = (v57 * 3 rescue __php_op(:*, v57, 3))
        nxt_9 = true
        break
    end
    if brk_9
        brk_9 = false
        break
    end
    if nxt_9
        nxt_9 = false
        next
    end
    puts(v10, v13)
end
v44 = StandardError.new(nil)
v4 = [9223372036854775807, v44]
v8 = { Float::MAX => v4, "b" => "b" }
