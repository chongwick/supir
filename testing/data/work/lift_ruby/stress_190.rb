class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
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
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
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
def __caught(error)
    SeqThrown === error ? error.value : error
end
v7 = [3]
v4 = [9, v7]
v8 = { v4 => 2, 3 => 1 }
for v10, v11 in __pairs("b")
    v13 = nil
    v35 = __append((v13 ||= []), 2)
    return
    while true
        puts(3, v13)
        v20 = nil
        break unless __php_true(v20)
        v22 = 0
        v22 = (v22 - 1 rescue __num(v22) - 1)
        begin
            puts(v4)
            v40 = nil
            case v20
                when v40
                    next
            end
        rescue StandardError, SystemStackError => v37
            v37 = __caught(v37)
            retry
            break
        end
        v22 = (v22 + 1 rescue __num(v22) + 1)
    end
    v24 = 9
    for v13 in __values(v24)
        v15 = (v4 == "a")
        if v15
            nxt_9 = true
            break
        end
        v13 = (v24 + v15)
    end
    if nxt_9
        nxt_9 = false
        next
    end
    puts(3, v13)
    v20 = nil
end
